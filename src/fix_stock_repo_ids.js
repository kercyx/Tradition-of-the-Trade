/**
 * Usage:
 * Extract pro.repo and name it pro.repo.json, put it in the src folder.
 * Run node .\src\fix_stock_repo_ids.js
 */

const { readFile, writeFile } = require("fs-extra");

const NPCS_PATH = "content/super/traditions_npcs.repository.json";

async function main() {
	try {
		console.log("Running...");
		const npcs = JSON.parse((await readFile(NPCS_PATH)).toString());
		const repo = JSON.parse((await readFile("src/pro.repo.json")).toString());
		const repoSet = new Set();

		for (const entry of repo) {
			if (!entry["ID_"]) continue;
			repoSet.add(entry["ID_"]);
		}

		for (const [id, entry] of Object.entries(npcs)) {
			if (repoSet.has(id)) {
				console.log(`Vanilla repo entry ${id} found! Deleting...`);
				delete npcs[id];
			}
		}

		await writeFile(
			NPCS_PATH,
			JSON.stringify(
				Object.keys(npcs)
					.sort()
					.reduce((result, key) => {
						result[key] = npcs[key];
						return result;
					}, {}),
				null,
				4,
			),
		);
		console.log("Successfully updated NPC repository entries.");
	} catch (err) {
		console.error(err);
	}
}

main();
