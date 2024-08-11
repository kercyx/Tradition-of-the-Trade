const { log, LogLevel } = require("@peacockproject/core/loggingInterop")

module.exports = function TraditionsOfTheTrade(controller) {
	if (!controller.smf.modIsInstalled("Kercyx.Tradition")) {
		log(LogLevel.ERROR, "[Taditions of the Trade] Mod currently not deployed, please deploy it in SMF")
		return
	}

	controller.missionsInLocations["LOCATION_BUDAPEST"] = ["124b6964-b3bb-4457-b085-08f9a7dc7fb7"]

	controller.configManager.configs.LocationsData["parents"]["LOCATION_PARENT_BUDAPEST"] = {
		Id: "LOCATION_PARENT_BUDAPEST",
		Guid: "418d5063-6948-4cda-bd84-f9f575a4bb4d",
		Type: "location",
		Subtype: "location",
		RMTPrice: -1,
		GamePrice: -1,
		IsPurchasable: false,
		IsPublished: true,
		IsDroppable: false,
		Capabilities: [],
		Qualities: {},
		Properties: {
			Icon: "images/bdm_tiles/location_parent_budapest/tile.jpg",
			LockedIcon: "images/bdm_tiles/location_parent_budapest/tile.jpg",
			DlcImage: "images/livetile/dlc/tile_hitman3.jpg",
			DlcName: "GAME_STORE_METADATA_S3_GAME_TITLE",
			IsLocked: false,
			UpcomingContent: false,
			UpcomingKey: "UI_MENU_LIVETILE_CONTENT_UPCOMING_HEADLINE",
			Background: "images/bdm_tiles/location_parent_budapest/background.jpg",
			Order: 75,
			LimitedLoadout: false,
			NormalLoadoutUnlock: "",
			ProgressionKey: "LOCATION_BUDAPEST",
			Season: 1,
			RequiredResources: ["[assembly:/_pro/scenes/missions/bangkok/scene_zika.entity].entitytemplate"],
			Entitlements: ["H1_LEGACY_STANDARD"]
		}
	}

	controller.configManager.configs.LocationsData["children"]["LOCATION_BUDAPEST"] = {
		Id: "LOCATION_BUDAPEST",
		Guid: "7d1de2f1-60ec-44e6-b646-2f020ca8779b",
		Type: "location",
		Subtype: "sublocation",
		RMTPrice: -1,
		GamePrice: -1,
		IsPurchasable: false,
		IsPublished: true,
		IsDroppable: false,
		Capabilities: [],
		Qualities: {},
		Properties: {
			ParentLocation: "LOCATION_PARENT_BUDAPEST",
			Icon: "images/bdm_tiles/location_parent_budapest/tile.jpg",
			LockedIcon: "images/bdm_tiles/location_parent_budapest/tile.jpg",
			DlcImage: "images/livetile/dlc/tile_hitman3.jpg",
			DlcName: "GAME_STORE_METADATA_S3_GAME_TITLE",
			IsLocked: false,
			UpcomingContent: false,
			UpcomingKey: "UI_MENU_LIVETILE_CONTENT_UPCOMING_HEADLINE",
			Background: "images/bdm_tiles/location_parent_budapest/background.jpg",
			Order: 0,
			LimitedLoadout: false,
			ProgressionKey: "LOCATION_BUDAPEST",
			CreateContractId: "964fd95c-789c-412c-bff5-17d276a92844",
			HideProgression: false,
			RequiredResources: ["[assembly:/_pro/scenes/missions/bangkok/scene_zika.entity].entitytemplate"],
			Entitlements: ["H1_LEGACY_EXPANSION"]
		}
	}

	controller.configManager.configs.LocationsData["parents"] = Object.entries(
		controller.configManager.configs.LocationsData["parents"]
	)
		.sort((a, b) => a[1]["Properties"]["Order"] - b[1]["Properties"]["Order"])
		.reduce(
			(obj, [key, value]) => ({
				...obj,
				[key]: value
			}),
			{}
		)

	controller.configManager.configs.LocationsData["children"] = Object.entries(
		controller.configManager.configs.LocationsData["children"]
	)
		.sort((a, b) => a[1]["Properties"]["Order"] - b[1]["Properties"]["Order"])
		.reduce(
			(obj, [key, value]) => ({
				...obj,
				[key]: value
			}),
			{}
		)

	log(LogLevel.INFO, "[Traditions of the Trade] Plugin active.")
}
