const fg = require("fast-glob")
const { readFile, writeFile, appendFile } = require("fs-extra")
const { randomUUID } = require("crypto")
const LosslessJSON = require("lossless-json")

const UNIQUE_NPCS_PATH =
	"content/super/traditions_unique_npcs.repository.json"
const NPCS_PATH = "content/super/traditions_npcs.repository.json"

async function main() {
	const paths = await fg("content/**/+([!.]).entity.json")
	const uniques = JSON.parse(await readFile(UNIQUE_NPCS_PATH))
	const npcs = JSON.parse(await readFile(NPCS_PATH))
	const unnamed = []

	const actors = {}

	for (const path of paths) {
		const file = LosslessJSON.parse((await readFile(path)).toString())
		const ents = file["subEntities"]

		const newIds = {}
		let shouldWrite = false

		for (const [id, ent] of Object.entries(ents)) {
			if (
				ent["factory"] !=
				"[assembly:/templates/gameplay/ai2/actors.template?/npcactor.entitytemplate].pc_entitytype"
			)
				continue
			if (id in actors) {
				console.log(
					`Actor with duplicate entity id (${id}) found in ${path}! Skipping...`
				)
				continue
			}

			const props = ent["properties"]
			const data = {
				id: props["RepositoryId"]?.["value"],
				name: props["m_sActorName"]?.["value"] ?? "John Doe",
				outfit: props["m_OutfitRepositoryID"]?.["value"],
				charset: Math.floor(
					props["m_nOutfitCharset"]?.["value"] ?? 0
				),
				variation: Math.floor(
					props["m_nOutfitVariation"]?.["value"] ?? 0
				)
			}

			const isDuplicate = Object.values(actors).some(
				(entry) => entry["id"] == data["id"]
			)
			// IDs not registered in either repository file are copied from
			// elsewhere (e.g. the base game) and need a fresh UUID.
			const isUnregistered =
				data["id"] == null ||
				(!(data["id"] in uniques) && !(data["id"] in npcs))

			if (isDuplicate || isUnregistered) {
				const old = data["id"] ?? "<none>"
				data["id"] = randomUUID()
				if (ent["properties"]["RepositoryId"]) {
					ent["properties"]["RepositoryId"]["value"] = data["id"]
				} else {
					ent["properties"]["RepositoryId"] = {
						type: "ZGuid",
						value: data["id"]
					}
				}
				shouldWrite = true
				newIds[id] = [
					old,
					data["id"]
				]
			}

			if (data.name === "John Doe" || data.name === "Jane Doe") {
				console.log(
					`NPC ${data.id} is named ${data.name} and should be properly named before release!`
				)
				unnamed.push({
					path,
					entity: id,
					id: data.id,
					name: data.name
				})
			}
			actors[id] = data
		}

		if (shouldWrite) {
			file["subEntities"] = ents
			await writeFile(path, LosslessJSON.stringify(file, null, 4))

			console.log(
				`The following entities in "${path}" were given new repository ids [<entity id>: <old repository id> - <new repository id> (<actor name>)]:`
			)
			for (const [id, data] of Object.entries(newIds)) {
				console.log(
					`\t${id}: ${data[0]} - ${data[1]} (${actors[id]["name"]})`
				)
			}
		}
	}

	for (const [id, data] of Object.entries(actors)) {
		if (data.id in uniques) {
			console.log(
				`${data.id} (${id}) found in unique npcs repository - skipping.`
			)

			if (data.id in npcs) {
				console.log(
					`\tThe above ID was also found in the NPCs repository - this entry will be removed.`
				)
				delete npcs[data.id]
			}

			continue
		}

		npcs[data.id] = {
			Image: `images/actors/actor_${data.outfit}_${data.variation}_${data.charset}_0.jpg`,
			Name: data.name,
			Outfit: data.outfit,
			CharacterSetIndex: data.charset,
			OutfitVariationIndex: data.variation,
			Description: "Unknown",
			Description_LOC: "actor_description",
			Tile: "images/actors/default_target.png"
		}
	}

	const foundActorIds = Object.values(actors).flatMap((data) => data.id)
	const oldIds = Object.keys(npcs).filter(
		(id) => !foundActorIds.includes(id)
	)
	if (oldIds.length > 0) {
		console.log(
			"The following IDs were found in the NPCs repository, but no longer exist in any entities - these will be removed:"
		)
		for (const id of oldIds) {
			console.log(`\t${id}`)
			delete npcs[id]
		}
	}

	await writeFile(
		NPCS_PATH,
		JSON.stringify(
			Object.keys(npcs)
				.sort()
				.reduce((result, key) => {
					result[key] = npcs[key]
					return result
				}, {}),
			null,
			4
		)
	)

	const savedNpcs = JSON.parse(await readFile(NPCS_PATH))
	const nameCounts = new Map()
	for (const npc of Object.values(savedNpcs)) {
		nameCounts.set(npc.Name, (nameCounts.get(npc.Name) ?? 0) + 1)
	}
	const duplicateNames = Object.entries(savedNpcs).filter(
		([, npc]) => nameCounts.get(npc.Name) > 1
	)
	for (const [id, npc] of duplicateNames) {
		const message = `NPC ${id} has non-unique name ${npc.Name}!`
		if (process.env.GITHUB_ACTIONS) {
			console.log(
				`::warning::${message.replace(/%/g, "%25").replace(/\r/g, "%0D").replace(/\n/g, "%0A")}`
			)
		} else {
			console.log(message)
		}
	}
	if (
		duplicateNames.length > 0 &&
		process.env.GITHUB_ACTIONS &&
		process.env.GITHUB_STEP_SUMMARY
	) {
		const lines = [
			"### :memo: The following NPCs were found to have non-unique names:",
			"",
			...duplicateNames.map(
				([id, npc]) =>
					`- \`${id}\`: ${npc.Name.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\r?\n/g, " ")}`
			),
			""
		]
		await appendFile(
			process.env.GITHUB_STEP_SUMMARY,
			`\n${lines.join("\n")}\n`
		)
	}

	if (unnamed.length > 0) {
		console.log(`${unnamed.length} NPCs to name properly.`)

		// Emit non-failing GitHub Actions warning annotations and a step
		// summary so placeholder-named NPCs are visible in the workflow UI.
		if (process.env.GITHUB_ACTIONS) {
			for (const npc of unnamed) {
				console.log(
					`::warning file=${npc.path},title=Unnamed NPC::Entity ${npc.entity} (repository id ${npc.id}) is named "${npc.name}" and should be properly named before release.`
				)
			}

			if (process.env.GITHUB_STEP_SUMMARY) {
				const lines = [
					`### :memo: ${unnamed.length} NPC${unnamed.length == 1 ? "" : "s"} to name properly`,
					"",
					"| Entity file | Entity ID | Repository ID | Placeholder name |",
					"| --- | --- | --- | --- |",
					...unnamed.map(
						(npc) =>
							`| \`${npc.path}\` | \`${npc.entity}\` | \`${npc.id}\` | ${npc.name} |`
					),
					""
				]
				await appendFile(
					process.env.GITHUB_STEP_SUMMARY,
					lines.join("\n")
				)
			}
		}
	}
	console.log("Successfully updated NPC repository entries.")
}

main()
