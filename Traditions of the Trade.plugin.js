/**
 * @import {SavedChallengeGroup} from "@peacockproject/core/types/challenges.d.ts"
 * @import {MasteryPackage} from "@peacockproject/core/types/mastery.d.ts"
 * @import {Controller} from "@peacockproject/core/controller.d.ts"
 */
const { log, LogLevel } = require("@peacockproject/core/loggingInterop")
const {
	getUserData,
	writeUserData
} = require("@peacockproject/core/databaseHandler")
const { defaultSuits } = require("@peacockproject/core/utils")

const chameleonOutfits = Object.values({
	"swim trunks": "00df8c42-2f8f-492f-b03c-23257b4adc2c",
	"food stand worker": "e9ed2969-146a-472d-8e87-39c77bd1757d",
	"sapienza cafe waiter": "430e8743-df1a-4e88-955f-793bff2e3a6a",
	"bakery guys": "10601c6b-1f65-44ed-92a1-bf843f023d3f",
	"casino staff": "5edcef70-c4bb-4856-9124-de3d39fa814a",
	bellboy: "57669117-fbf3-4630-80e3-53e5420a8f30",
	"kitchen staff": "85971c2e-34ae-423f-9653-bc32c5f3e4f7",
	"hotel staff": "c96f9796-0194-47c6-836c-102473cc6c3c",
	"hotel security": "07f3479a-29fc-45e0-bb80-e49a41c0c410",
	"cicada bodyguard": "d01c8adc-735c-44f0-9105-b28d85062def",
	"fuchs bodyguard": "4c8941af-541c-4bb9-a8e3-8b8e61b0a789",
	groundskeeper: "7f6da010-1a96-4783-83e0-48c55a3e7103",
	"sheikh guard": "f0a52fef-608a-4fa8-9fd6-bd5c15506188",
	"wine shop somellier": "7fed7c24-08b2-468b-8e49-22b5ad59b56b",
	"piano black": "8546e94d-a270-4190-ab72-d5dae02a833e",
	"granite grey": "cebd2b06-eda0-44ed-a6e0-6dcc8068ea8d",
	"hotel robes": "23deaaaf-d0af-41a5-98a3-e2708670083f",
	police: "090b6cfd-0335-4ad5-8139-5c17388a1910",
	masseur: "138eda40-501a-48b8-affc-928321566a4e"
})

/**
 * @type {SavedChallengeGroup[]}
 */
const budapestChallenges = [
	{
		Name: "UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_SIGNATUREKILL",
		Image: "images/challenges/categories/assassination/tile.jpg",
		Icon: "challenge_category_assassination",
		CategoryId: "assassination",
		Description:
			"UI_MENU_PAGE_CHALLENGE_CATEGORY_DESCRIPTION_SIGNATUREKILL",
		OrderIndex: 0,
		Challenges: [
			{
				Id: "7ef1605c-5103-4323-aa28-c5652e88075c",
				Name: "UI_CHALLENGES_BUDAPEST_ELIMINATE_FRANTZ_SHOWER_NAME",
				ImageName:
					"images/challenges/traditions/frantz_shower.jpg",
				Description:
					"UI_CHALLENGES_BUDAPEST_ELIMINATE_FRANTZ_SHOWER_DESC",
				Rewards: {
					MasteryXP: 2000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_SIGNATUREKILL",
				Icon: "challenge_category_assassination",
				LocationId: "LOCATION_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "location",
				DifficultyLevels: [],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Scope: "session",
					States: {
						Start: {
							FRANTZINSHOWER: {
								Transition: "ConfirmKill"
							}
						},
						ConfirmKill: {
							Kill: {
								Condition: {
									$eq: [
										"$Value.RepositoryId",
										"7a43073b-f3cc-42d6-92b7-ad6e1a46ccea"
									]
								},
								Transition: "Success"
							},
							FRANTZOUTOFSHOWER: {
								Transition: "Start"
							}
						}
					}
				},
				Tags: [
					"story",
					"hard",
					"assassination"
				]
			},
			{
				Id: "d6442eda-f3e6-4105-902f-8182ae162ce6",
				Name: "UI_CHALLENGES_BUDAPEST_ELIMINATE_FRANTZ_SMOTHER_NAME",
				ImageName:
					"images/challenges/traditions/frantz_smother.jpg",
				Description:
					"UI_CHALLENGES_BUDAPEST_ELIMINATE_FRANTZ_SMOTHER_DESC",
				Rewards: {
					MasteryXP: 4000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_SIGNATUREKILL",
				Icon: "challenge_category_assassination",
				LocationId: "LOCATION_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "contract",
				DifficultyLevels: [],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Scope: "session",
					States: {
						Start: {
							Level_Setup_Events: {
								Condition: {
									$eq: [
										"$Value.Event_metricvalue",
										"Frantz_Smothered"
									]
								},
								Transition: "Success"
							}
						}
					}
				},
				Tags: [
					"story",
					"hard",
					"assassination"
				],
				InclusionData: {
					ContractIds: [
						"124b6964-b3bb-4457-b085-08f9a7dc7fb7"
					]
				}
			},

			{
				Id: "d6442eda-f3e6-4105-902f-8182ae162ce6",
				Name: "UI_CHALLENGES_BUDAPEST_ELIMINATE_FRANTZ_BALCONY_NAME",
				ImageName:
					"images/challenges/traditions/frantz_balcony.jpg",
				Description:
					"UI_CHALLENGES_BUDAPEST_ELIMINATE_FRANTZ_BALCONY_DESC",
				Rewards: {
					MasteryXP: 2000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_SIGNATUREKILL",
				Icon: "challenge_category_assassination",
				LocationId: "LOCATION_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "location",
				DifficultyLevels: [],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Scope: "session",
					States: {
						Start: {
							setpieces: {
								Condition: {
									$eq: [
										"$Value.RepositoryId",
										"b3f01212-0bf4-4a11-a6a0-3d62ebe8329a"
									]
								},
								Transition: "PushPrimed"
							}
						},
						PushPrimed: {
							Kill: {
								Condition: {
									$and: [
										{
											$eq: [
												"$Value.RepositoryId",
												"7a43073b-f3cc-42d6-92b7-ad6e1a46ccea"
											]
										},
										{
											$eq: [
												"$Value.KillMethodStrict",
												"accident_push"
											]
										}
									]
								},
								Transition: "Success"
							}
						}
					}
				},
				Tags: [
					"story",
					"hard",
					"assassination"
				]
			},
			{
				Id: "dc75d6ba-2f3c-4a90-b552-d7c1ff055448",
				Name: "UI_CHALLENGES_BUDAPEST_ELIMINATE_FRITZ_SAUNA_NAME",
				ImageName: "images/challenges/traditions/fritz_sauna.jpg",
				Description:
					"UI_CHALLENGES_BUDAPEST_ELIMINATE_FRITZ_SAUNA_DESC",
				Rewards: {
					MasteryXP: 4000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_SIGNATUREKILL",
				Icon: "challenge_category_assassination",
				LocationId: "LOCATION_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "location",
				DifficultyLevels: [],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Scope: "session",
					States: {
						Start: {
							FRITZINSAUNA: {
								Transition: "ConfirmKill"
							}
						},
						ConfirmKill: {
							Kill: {
								Condition: {
									$and: [
										{
											$eq: [
												"$Value.RepositoryId",
												"4678f98b-8bb9-483c-882d-338349a94123"
											]
										},
										{
											$eq: [
												"$Value.Accident",
												true
											]
										}
									]
								},
								Transition: "Success"
							},
							FRITZOUTOFSAUNA: {
								Transition: "Start"
							}
						}
					}
				},
				Tags: [
					"story",
					"hard",
					"assassination"
				]
			},
			{
				Id: "e24fc008-6783-4eca-a3a0-92fd34468552",
				Name: "UI_CHALLENGES_BUDAPEST_ELIMINATE_FRITZ_POOL_NAME",
				ImageName: "images/challenges/traditions/fritz_pool.jpg",
				Description:
					"UI_CHALLENGES_BUDAPEST_ELIMINATE_FRITZ_POOL_DESC",
				Rewards: {
					MasteryXP: 4000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_SIGNATUREKILL",
				Icon: "challenge_category_assassination",
				LocationId: "LOCATION_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "location",
				DifficultyLevels: [],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Scope: "session",
					States: {
						Start: {
							Level_Setup_Events: {
								Condition: {
									$eq: [
										"$Value.Event_metricvalue",
										"Fritz_Drowned_In_Pool"
									]
								},
								Transition: "Success"
							}
						}
					}
				},
				Tags: [
					"story",
					"hard",
					"assassination"
				]
			},
			{
				Id: "febce660-883b-4fa1-a772-8201d634af43",
				Name: "UI_CHALLENGES_BUDAPEST_DAY_ELIMINATE_ONLY_FRANTZ_NAME",
				ImageName:
					"images/challenges/traditions/day_only_frantz.jpg",
				Description:
					"UI_CHALLENGES_BUDAPEST_DAY_ELIMINATE_ONLY_FRANTZ_DESC",
				Rewards: {
					MasteryXP: 1000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_SIGNATUREKILL",
				Icon: "challenge_category_assassination",
				LocationId: "LOCATION_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "contract",
				DifficultyLevels: [],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Scope: "session",
					States: {
						Start: {
							Kill: {
								Condition: {
									$eq: [
										"$Value.RepositoryId",
										"4678f98b-8bb9-483c-882d-338349a94123"
									]
								},
								Transition: "Failure"
							},
							exit_gate: {
								Transition: "Success"
							}
						}
					}
				},
				Tags: [
					"story",
					"hard",
					"assassination"
				],
				InclusionData: {
					ContractIds: [
						"8ca492f0-f5c0-4d8f-8f3d-414604464428"
					]
				}
			},
			{
				Id: "e827c221-37b0-4e27-865b-d2e771a3a27c",
				Name: "UI_CHALLENGES_BUDAPEST_47_ASSASINATION_FIBER_NAME",
				ImageName:
					"images/challenges/profile_challenges/generic_location_47_fiberwire.jpg",
				Description:
					"UI_CHALLENGES_BUDAPEST_47_ASSASINATION_FIBER_DESC",
				Rewards: {
					MasteryXP: 1000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_SIGNATUREKILL",
				Icon: "challenge_category_assassination",
				LocationId: "LOCATION_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "location",
				DifficultyLevels: [],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Scope: "session",
					States: {
						Start: {
							Kill: {
								Condition: {
									$and: [
										{
											$eq: [
												"$Value.IsTarget",
												true
											]
										},
										{
											$eq: [
												"$Value.KillItemCategory",
												"fiberwire"
											]
										}
									]
								},
								Transition: "Success"
							}
						}
					}
				},
				Tags: [
					"story",
					"easy",
					"assassination"
				]
			},
			{
				Id: "b64a36c7-0bf3-4b29-baf9-59a4c6305f4b",
				Name: "UI_CHALLENGES_BUDAPEST_47_ASSASINATION_DROWN_NAME",
				ImageName:
					"images/challenges/profile_challenges/generic_location_47_drown.jpg",
				Description:
					"UI_CHALLENGES_BUDAPEST_47_ASSASINATION_DROWN_DESC",
				Rewards: {
					MasteryXP: 1000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_SIGNATUREKILL",
				Icon: "challenge_category_assassination",
				LocationId: "LOCATION_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "location",
				DifficultyLevels: [],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Scope: "session",
					States: {
						Start: {
							Kill: {
								Condition: {
									$and: [
										{
											$eq: [
												"$Value.IsTarget",
												true
											]
										},
										{
											$eq: [
												"$Value.KillMethodStrict",
												"accident_drown"
											]
										}
									]
								},
								Transition: "Success"
							}
						}
					}
				},
				Tags: [
					"story",
					"easy",
					"assassination"
				]
			},
			{
				Id: "1a875353-e0b0-4365-af03-5d26aab6d1bc",
				Name: "UI_CHALLENGES_BUDAPEST_47_MASTER_OF_TRADE_NAME",
				ImageName:
					"images/challenges/profile_challenges/generic_location_47_versatile.jpg",
				Description:
					"UI_CHALLENGES_BUDAPEST_47_MASTER_OF_TRADE_DESC",
				Rewards: {
					MasteryXP: 4000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_SIGNATUREKILL",
				Icon: "challenge_category_assassination",
				LocationId: "LOCATION_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "location",
				DifficultyLevels: [],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Constants: {
						RequiredChallenges: [
							"7ca94dc8-4a75-4397-b726-df83e37eee0d",
							"719e1bf4-62f2-4cc1-a98f-daa4b4d26f77",
							"6081dfa8-56c8-407b-8434-639e36a47d5f",
							"b64a36c7-0bf3-4b29-baf9-59a4c6305f4b",
							"e827c221-37b0-4e27-865b-d2e771a3a27c"
						]
					},
					Context: {
						CompletedChallenges: []
					},
					ContextListeners: {
						CompletedChallenges: {
							comparand: "$.RequiredChallenges",
							type: "challengetree"
						}
					},
					Scope: "hit",
					States: {
						Start: {
							ChallengeCompleted: [
								{
									$pushunique: [
										"CompletedChallenges",
										"$Value.ChallengeId"
									]
								},
								{
									Condition: {
										$all: {
											"?": {
												$any: {
													"?": {
														$eq: [
															"$.#",
															"$.##"
														]
													},
													in: "$.CompletedChallenges"
												}
											},
											in: "$.RequiredChallenges"
										}
									},
									Transition: "Success"
								}
							]
						}
					}
				},
				Tags: [
					"story",
					"hard",
					"assassination"
				]
			},
			{
				Id: "7ca94dc8-4a75-4397-b726-df83e37eee0d",
				Name: "UI_CHALLENGES_BUDAPEST_47_ASSASINATION_HEADSHOT_NAME",
				ImageName:
					"images/challenges/profile_challenges/generic_location_47_headshot.jpg",
				Description:
					"UI_CHALLENGES_BUDAPEST_47_ASSASINATION_HEADSHOT_DESC",
				Rewards: {
					MasteryXP: 1000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_SIGNATUREKILL",
				Icon: "challenge_category_assassination",
				LocationId: "LOCATION_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "location",
				DifficultyLevels: [],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Scope: "session",
					States: {
						Start: {
							Kill: {
								Condition: {
									$and: [
										{
											$eq: [
												"$Value.IsTarget",
												true
											]
										},
										{
											$eq: [
												"$Value.IsHeadshot",
												true
											]
										}
									]
								},
								Transition: "Success"
							}
						}
					}
				},
				Tags: [
					"story",
					"easy",
					"assassination"
				]
			},
			{
				Id: "719e1bf4-62f2-4cc1-a98f-daa4b4d26f77",
				Name: "UI_CHALLENGES_BUDAPEST_47_ASSASINATION_POISON_NAME",
				ImageName:
					"images/challenges/profile_challenges/generic_location_47_poison.jpg",
				Description:
					"UI_CHALLENGES_BUDAPEST_47_ASSASINATION_POISON_DESC",
				Rewards: {
					MasteryXP: 1000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_SIGNATUREKILL",
				Icon: "challenge_category_assassination",
				LocationId: "LOCATION_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "location",
				DifficultyLevels: [],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Scope: "session",
					States: {
						Start: {
							Kill: {
								Condition: {
									$and: [
										{
											$eq: [
												"$Value.IsTarget",
												true
											]
										},
										{
											$eq: [
												"$Value.KillClass",
												"poison"
											]
										}
									]
								},
								Transition: "Success"
							}
						}
					}
				},
				Tags: [
					"story",
					"easy",
					"assassination"
				]
			},
			{
				Id: "6081dfa8-56c8-407b-8434-639e36a47d5f",
				Name: "UI_CHALLENGES_BUDAPEST_47_ASSASINATION_ACCIDENT_NAME",
				ImageName:
					"images/challenges/profile_challenges/generic_location_47_accident.jpg",
				Description:
					"UI_CHALLENGES_BUDAPEST_47_ASSASINATION_ACCIDENT_DESC",
				Rewards: {
					MasteryXP: 1000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_SIGNATUREKILL",
				Icon: "challenge_category_assassination",
				LocationId: "LOCATION_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "location",
				DifficultyLevels: [],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Scope: "session",
					States: {
						Start: {
							Kill: {
								Condition: {
									$and: [
										{
											$eq: [
												"$Value.IsTarget",
												true
											]
										},
										{
											$eq: [
												"$Value.Accident",
												true
											]
										}
									]
								},
								Transition: "Success"
							}
						}
					}
				},
				Tags: [
					"story",
					"easy",
					"assassination"
				]
			},
			{
				Id: "26780e71-2e7a-4a7d-b559-8fc60cca22d5",
				Name: "UI_CHALLENGES_COTC_KILL_MASSAGE_NAME",
				ImageName: "images/challenges/traditions/cotc_massage.jpg",
				Description: "UI_CHALLENGES_COTC_KILL_MASSAGE_DESC",
				Rewards: {
					MasteryXP: 2000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_SIGNATUREKILL",
				Icon: "challenge_category_assassination",
				LocationId: "LOCATION_BUDAPEST_CONVENTION",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "location",
				DifficultyLevels: [],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Scope: "session",
					States: {
						Start: {
							Kill: {
								Condition: {
									$and: [
										{
											$eq: [
												"$Value.IsTarget",
												true
											]
										},
										{
											$eq: [
												"$Value.SetPieceId",
												"18914414-5f69-4f3d-856e-a6b4a61415bf"
											]
										}
									]
								},
								Transition: "Success"
							}
						}
					}
				},
				Tags: [
					"story",
					"easy",
					"assassination"
				]
			},
			{
				Id: "3fe9fe22-2dbf-465b-a217-9ea29bce61be",
				Name: "UI_CHALLENGES_BUDAPEST_47_ASSASINATION_FIBER_NAME",
				ImageName:
					"images/challenges/profile_challenges/generic_location_47_fiberwire.jpg",
				Description:
					"UI_CHALLENGES_BUDAPEST_47_ASSASINATION_FIBER_DESC",
				Rewards: {
					MasteryXP: 1000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_SIGNATUREKILL",
				Icon: "challenge_category_assassination",
				LocationId: "LOCATION_BUDAPEST_CONVENTION",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "location",
				DifficultyLevels: [],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Scope: "session",
					States: {
						Start: {
							Kill: {
								Condition: {
									$and: [
										{
											$eq: [
												"$Value.IsTarget",
												true
											]
										},
										{
											$eq: [
												"$Value.KillItemCategory",
												"fiberwire"
											]
										}
									]
								},
								Transition: "Success"
							}
						}
					}
				},
				Tags: [
					"story",
					"easy",
					"assassination"
				]
			},
			{
				Id: "200c6303-c723-44b7-8a3d-f9171fd62dad",
				Name: "UI_CHALLENGES_BUDAPEST_47_ASSASINATION_DROWN_NAME",
				ImageName:
					"images/challenges/profile_challenges/generic_location_47_drown.jpg",
				Description:
					"UI_CHALLENGES_BUDAPEST_47_ASSASINATION_DROWN_DESC",
				Rewards: {
					MasteryXP: 1000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_SIGNATUREKILL",
				Icon: "challenge_category_assassination",
				LocationId: "LOCATION_BUDAPEST_CONVENTION",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "location",
				DifficultyLevels: [],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Scope: "session",
					States: {
						Start: {
							Kill: {
								Condition: {
									$and: [
										{
											$eq: [
												"$Value.IsTarget",
												true
											]
										},
										{
											$eq: [
												"$Value.KillMethodStrict",
												"accident_drown"
											]
										}
									]
								},
								Transition: "Success"
							}
						}
					}
				},
				Tags: [
					"story",
					"easy",
					"assassination"
				]
			},
			{
				Id: "1f0feb3f-bd1e-4789-8f01-e4116c0e3842",
				Name: "UI_CHALLENGES_BUDAPEST_47_MASTER_OF_TRADE_NAME",
				ImageName:
					"images/challenges/profile_challenges/generic_location_47_versatile.jpg",
				Description:
					"UI_CHALLENGES_BUDAPEST_47_MASTER_OF_TRADE_DESC",
				Rewards: {
					MasteryXP: 4000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_SIGNATUREKILL",
				Icon: "challenge_category_assassination",
				LocationId: "LOCATION_BUDAPEST_CONVENTION",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "location",
				DifficultyLevels: [],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Constants: {
						RequiredChallenges: [
							"6f937b3e-31a6-46b2-9f68-de585c743131",
							"9c574246-956e-40df-ad41-80ce9aef600b",
							"92b2b121-a6a8-41d5-9527-aed7b75628a8",
							"200c6303-c723-44b7-8a3d-f9171fd62dad",
							"3fe9fe22-2dbf-465b-a217-9ea29bce61be"
						]
					},
					Context: {
						CompletedChallenges: []
					},
					ContextListeners: {
						CompletedChallenges: {
							comparand: "$.RequiredChallenges",
							type: "challengetree"
						}
					},
					Scope: "hit",
					States: {
						Start: {
							ChallengeCompleted: [
								{
									$pushunique: [
										"CompletedChallenges",
										"$Value.ChallengeId"
									]
								},
								{
									Condition: {
										$all: {
											"?": {
												$any: {
													"?": {
														$eq: [
															"$.#",
															"$.##"
														]
													},
													in: "$.CompletedChallenges"
												}
											},
											in: "$.RequiredChallenges"
										}
									},
									Transition: "Success"
								}
							]
						}
					}
				},
				Tags: [
					"story",
					"hard",
					"assassination"
				]
			},
			{
				Id: "6f937b3e-31a6-46b2-9f68-de585c743131",
				Name: "UI_CHALLENGES_BUDAPEST_47_ASSASINATION_HEADSHOT_NAME",
				ImageName:
					"images/challenges/profile_challenges/generic_location_47_headshot.jpg",
				Description:
					"UI_CHALLENGES_BUDAPEST_47_ASSASINATION_HEADSHOT_DESC",
				Rewards: {
					MasteryXP: 1000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_SIGNATUREKILL",
				Icon: "challenge_category_assassination",
				LocationId: "LOCATION_BUDAPEST_CONVENTION",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "location",
				DifficultyLevels: [],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Scope: "session",
					States: {
						Start: {
							Kill: {
								Condition: {
									$and: [
										{
											$eq: [
												"$Value.IsTarget",
												true
											]
										},
										{
											$eq: [
												"$Value.IsHeadshot",
												true
											]
										}
									]
								},
								Transition: "Success"
							}
						}
					}
				},
				Tags: [
					"story",
					"easy",
					"assassination"
				]
			},
			{
				Id: "9c574246-956e-40df-ad41-80ce9aef600b",
				Name: "UI_CHALLENGES_BUDAPEST_47_ASSASINATION_POISON_NAME",
				ImageName:
					"images/challenges/profile_challenges/generic_location_47_poison.jpg",
				Description:
					"UI_CHALLENGES_BUDAPEST_47_ASSASINATION_POISON_DESC",
				Rewards: {
					MasteryXP: 1000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_SIGNATUREKILL",
				Icon: "challenge_category_assassination",
				LocationId: "LOCATION_BUDAPEST_CONVENTION",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "location",
				DifficultyLevels: [],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Scope: "session",
					States: {
						Start: {
							Kill: {
								Condition: {
									$and: [
										{
											$eq: [
												"$Value.IsTarget",
												true
											]
										},
										{
											$eq: [
												"$Value.KillClass",
												"poison"
											]
										}
									]
								},
								Transition: "Success"
							}
						}
					}
				},
				Tags: [
					"story",
					"easy",
					"assassination"
				]
			},
			{
				Id: "92b2b121-a6a8-41d5-9527-aed7b75628a8",
				Name: "UI_CHALLENGES_BUDAPEST_47_ASSASINATION_ACCIDENT_NAME",
				ImageName:
					"images/challenges/profile_challenges/generic_location_47_accident.jpg",
				Description:
					"UI_CHALLENGES_BUDAPEST_47_ASSASINATION_ACCIDENT_DESC",
				Rewards: {
					MasteryXP: 1000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_SIGNATUREKILL",
				Icon: "challenge_category_assassination",
				LocationId: "LOCATION_BUDAPEST_CONVENTION",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "location",
				DifficultyLevels: [],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Scope: "session",
					States: {
						Start: {
							Kill: {
								Condition: {
									$and: [
										{
											$eq: [
												"$Value.IsTarget",
												true
											]
										},
										{
											$eq: [
												"$Value.Accident",
												true
											]
										}
									]
								},
								Transition: "Success"
							}
						}
					}
				},
				Tags: [
					"story",
					"easy",
					"assassination"
				]
			}
		]
	},
	{
		Name: "UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_EXPLORATION",
		Image: "images/challenges/categories/discovery/tile.jpg",
		Icon: "challenge_category_discovery",
		CategoryId: "discovery",
		Description:
			"UI_MENU_PAGE_CHALLENGE_CATEGORY_DESCRIPTION_EXPLORATION",
		OrderIndex: 1,
		Challenges: [
			{
				Id: "9e0734df-61f0-4baa-b7db-143bc92cd8f0",
				Name: "UI_CHALLENGES_TRADITIONS_HOTEL_ROBE_NAME",
				ImageName:
					"images/challenges/traditions/free_hotel_stuff.jpg",
				Description: "UI_CHALLENGES_TRADITIONS_HOTEL_ROBE_DESC",
				Rewards: {
					MasteryXP: 1000
				},
				Drops: [
					"TOKEN_OUTFIT_HERO_HOTEL_ROBES"
				],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_EXPLORATION",
				Icon: "challenge_category_discovery",
				LocationId: "LOCATION_PARENT_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "parentlocation",
				DifficultyLevels: [],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Context: {},
					Scope: "session",
					States: {
						Start: {
							Level_Setup_Events: {
								Condition: {
									$eq: [
										"$Value.Event_metricvalue",
										"47_Taken_Robe"
									]
								},
								Transition: "Success"
							}
						}
					}
				},
				Tags: [
					"story",
					"easy",
					"feats"
				]
			},
			{
				Id: "301cb971-7e2e-4643-80a1-6db08ffdda66",
				Name: "UI_CHALLENGES_TRADITIONS_FIND_LETTERS_NAME",
				ImageName: "images/challenges/traditions/find_letters.jpg",
				Description: "UI_CHALLENGES_TRADITIONS_FIND_LETTERS_DESC",
				Rewards: {
					MasteryXP: 1000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_EXPLORATION",
				Icon: "challenge_category_discovery",
				LocationId: "LOCATION_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "location",
				DifficultyLevels: [],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Constants: {
						Goal: 2
					},
					Context: {
						LettersTaken: []
					},
					ContextListeners: {
						LettersTaken: {
							type: "challengecounter",
							count: "($.LettersTaken).Count",
							total: "$.Goal"
						}
					},
					Scope: "session",
					States: {
						Start: {
							ItemPickedUp: [
								{
									Condition: {
										$or: [
											{
												$eq: [
													"$Value.RepositoryId",
													"93e91592-2261-4222-9b39-aed99bc21bb9"
												]
											},
											{
												$eq: [
													"$Value.RepositoryId",
													"a072bedf-9e26-4853-bb17-00f94148fbf0"
												]
											}
										]
									},
									Actions: {
										$pushunique: [
											"LettersTaken",
											"$Value.RepositoryId"
										]
									}
								},
								{
									Condition: {
										$eq: [
											"($.LettersTaken).Count",
											"$.Goal"
										]
									},
									Transition: "Success"
								}
							]
						}
					}
				},
				Tags: [
					"story",
					"discovery",
					"easy"
				]
			},
			{
				Id: "c5b47045-739d-4d4b-8d01-e7d77d9cfe7c",
				Name: "UI_CHALLENGES_TRADITIONS_ROYAL_CRUISE_NAME",
				ImageName: "images/challenges/traditions/royal_cruise.jpg",
				Description: "UI_CHALLENGES_TRADITIONS_ROYAL_CRUISE_DESC",
				Rewards: {
					MasteryXP: 1000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_EXPLORATION",
				Icon: "challenge_category_discovery",
				LocationId: "LOCATION_PARENT_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "parentlocation",
				DifficultyLevels: [],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Context: {},
					Scope: "session",
					States: {
						Start: {
							exit_gate: {
								Condition: {
									$eq: [
										"$Value.RepositoryId",
										"1efc13bc-350f-4e16-b446-f42e2b8cce37"
									]
								},
								Transition: "Success"
							}
						}
					}
				},
				Tags: [
					"story",
					"easy",
					"feats"
				]
			},
			{
				Id: "ea309940-4a5a-40c9-8366-38289ec312d0",
				Name: "UI_CHALLENGES_TRADITIONS_PUBLIC_TRANSIT_NAME",
				ImageName:
					"images/challenges/traditions/public_transit.jpg",
				Description:
					"UI_CHALLENGES_TRADITIONS_PUBLIC_TRANSIT_DESC",
				Rewards: {
					MasteryXP: 1000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_EXPLORATION",
				Icon: "challenge_category_discovery",
				LocationId: "LOCATION_PARENT_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "parentlocation",
				DifficultyLevels: [],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Context: {},
					Scope: "session",
					States: {
						Start: {
							exit_gate: {
								Condition: {
									$eq: [
										"$Value.RepositoryId",
										"cf3ea2c6-b488-4b26-a2e5-93ec6ebe993f"
									]
								},
								Transition: "Success"
							}
						}
					}
				},
				Tags: [
					"story",
					"easy",
					"feats"
				]
			},
			{
				Id: "bf1d5d72-31bd-4fe7-bcd7-aff7713b5b7b",
				Name: "UI_CHALLENGES_BUDAPEST_47_MASTER_OF_DISGUISE_NAME",
				ImageName:
					"images/challenges/profile_challenges/generic_location_47_chameleon.jpg",
				Description:
					"UI_CHALLENGES_BUDAPEST_47_MASTER_OF_DISGUISE_DESC",
				Rewards: {
					MasteryXP: 4000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_EXPLORATION",
				Icon: "challenge_category_discovery",
				LocationId: "LOCATION_PARENT_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "parentlocation",
				DifficultyLevels: [],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Constants: {
						EligibleDisguises: chameleonOutfits
					},
					Context: {
						DisguiseEquipped: []
					},
					ContextListeners: {
						DisguiseEquipped: {
							count: "($.DisguiseEquipped).Count",
							total: "($.EligibleDisguises).Count",
							type: "challengecounter"
						}
					},
					Scope: "hit",
					States: {
						Start: {
							Disguise: [
								{
									Condition: {
										$any: {
											"?": {
												$eq: [
													"$.#",
													"$Value"
												]
											},
											in: "$.EligibleDisguises"
										}
									},
									Actions: {
										$pushunique: [
											"DisguiseEquipped",
											"$Value"
										]
									}
								},
								{
									Condition: {
										$all: {
											"?": {
												$any: {
													"?": {
														$eq: [
															"$.#",
															"$.##"
														]
													},
													in: "$.DisguiseEquipped"
												}
											},
											in: "$.EligibleDisguises"
										}
									},
									Transition: "Success"
								}
							]
						}
					}
				},
				Tags: [
					"story",
					"hard",
					"discovery"
				]
			},
			{
				Id: "7ffe038e-89eb-4dc8-8ad7-6ee1668c2e47",
				Name: "UI_CHALLENGES_BUDAPEST_OPP_DISGUISE_FUCHS_BODYGUARD_NAME",
				ImageName:
					"images/challenges/traditions/budapest_opp_disguise_fuchs_bodyguard.jpg",
				Description:
					"UI_CHALLENGES_BUDAPEST_OPP_DISGUISE_FUCHS_BODYGUARD_DESC",
				Rewards: {
					MasteryXP: 1000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_EXPLORATION",
				Icon: "challenge_category_discovery",
				LocationId: "LOCATION_PARENT_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "parentlocation",
				DifficultyLevels: [],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Context: {},
					Scope: "session",
					States: {
						Start: {
							Disguise: {
								Condition: {
									$eq: [
										"$Value",
										"4c8941af-541c-4bb9-a8e3-8b8e61b0a789"
									]
								},
								Transition: "Success"
							}
						}
					}
				},
				Tags: [
					"story",
					"discovery",
					"easy"
				]
			},
			{
				Id: "6ade59bf-22f8-4f72-af0d-481ac3e0d191",
				Name: "UI_CHALLENGES_BUDAPEST_OPP_DISGUISE_BELLBOY_NAME",
				ImageName:
					"images/challenges/traditions/budapest_opp_disguise_bellboy.jpg",
				Description:
					"UI_CHALLENGES_BUDAPEST_OPP_DISGUISE_BELLBOY_DESC",
				Rewards: {
					MasteryXP: 1000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_EXPLORATION",
				Icon: "challenge_category_discovery",
				LocationId: "LOCATION_PARENT_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "parentlocation",
				DifficultyLevels: [],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Context: {},
					Scope: "session",
					States: {
						Start: {
							Disguise: {
								Condition: {
									$eq: [
										"$Value",
										"57669117-fbf3-4630-80e3-53e5420a8f30"
									]
								},
								Transition: "Success"
							}
						}
					}
				},
				Tags: [
					"story",
					"discovery",
					"easy"
				]
			},
			{
				Id: "7242c27c-9e3b-4814-9d67-29c114d42726",
				Name: "UI_CHALLENGES_BUDAPEST_OPP_DISGUISE_HOTEL_STAFF_NAME",
				ImageName:
					"images/challenges/traditions/budapest_opp_disguise_hotel_staff.jpg",
				Description:
					"UI_CHALLENGES_BUDAPEST_OPP_DISGUISE_HOTEL_STAFF_DESC",
				Rewards: {
					MasteryXP: 1000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_EXPLORATION",
				Icon: "challenge_category_discovery",
				LocationId: "LOCATION_PARENT_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "parentlocation",
				DifficultyLevels: [],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Context: {},
					Scope: "session",
					States: {
						Start: {
							Disguise: {
								Condition: {
									$eq: [
										"$Value",
										"c96f9796-0194-47c6-836c-102473cc6c3c"
									]
								},
								Transition: "Success"
							}
						}
					}
				},
				Tags: [
					"story",
					"discovery",
					"easy"
				]
			},
			{
				Id: "f3ef610a-8ed5-492d-b4d9-0669b452440c",
				Name: "UI_CHALLENGES_BUDAPEST_OPP_DISGUISE_SHEIKH_BODYGUARD_NAME",
				ImageName:
					"images/challenges/traditions/budapest_opp_disguise_sheikh_bodyguard.jpg",
				Description:
					"UI_CHALLENGES_BUDAPEST_OPP_DISGUISE_SHEIKH_BODYGUARD_DESC",
				Rewards: {
					MasteryXP: 1000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_EXPLORATION",
				Icon: "challenge_category_discovery",
				LocationId: "LOCATION_PARENT_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "parentlocation",
				DifficultyLevels: [],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Context: {},
					Scope: "session",
					States: {
						Start: {
							Disguise: {
								Condition: {
									$eq: [
										"$Value",
										"f0a52fef-608a-4fa8-9fd6-bd5c15506188"
									]
								},
								Transition: "Success"
							}
						}
					}
				},
				Tags: [
					"story",
					"discovery",
					"easy"
				]
			},
			{
				Id: "dbf27cf3-705c-453c-af99-e33904c31a77",
				Name: "UI_CHALLENGES_BUDAPEST_OPP_DISGUISE_CASINO_STAFF_NAME",
				ImageName:
					"images/challenges/traditions/budapest_opp_disguise_casino_staff.jpg",
				Description:
					"UI_CHALLENGES_BUDAPEST_OPP_DISGUISE_CASINO_STAFF_DESC",
				Rewards: {
					MasteryXP: 1000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_EXPLORATION",
				Icon: "challenge_category_discovery",
				LocationId: "LOCATION_PARENT_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "parentlocation",
				DifficultyLevels: [],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Context: {},
					Scope: "session",
					States: {
						Start: {
							Disguise: {
								Condition: {
									$eq: [
										"$Value",
										"5edcef70-c4bb-4856-9124-de3d39fa814a"
									]
								},
								Transition: "Success"
							}
						}
					}
				},
				Tags: [
					"story",
					"discovery",
					"easy"
				]
			},
			{
				Id: "4ace641d-2fc8-4a09-bd40-d4f79f7ef4bd",
				Name: "UI_CHALLENGES_BUDAPEST_OPP_DISGUISE_GUARD_NAME",
				ImageName:
					"images/challenges/traditions/budapest_opp_disguise_guard.jpg",
				Description:
					"UI_CHALLENGES_BUDAPEST_OPP_DISGUISE_GUARD_DESC",
				Rewards: {
					MasteryXP: 1000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_EXPLORATION",
				Icon: "challenge_category_discovery",
				LocationId: "LOCATION_PARENT_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "parentlocation",
				DifficultyLevels: [],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Context: {},
					Scope: "session",
					States: {
						Start: {
							Disguise: {
								Condition: {
									$eq: [
										"$Value",
										"07f3479a-29fc-45e0-bb80-e49a41c0c410"
									]
								},
								Transition: "Success"
							}
						}
					}
				},
				Tags: [
					"story",
					"discovery",
					"easy"
				]
			},
			{
				Id: "42c65c59-ca9a-490b-8df2-28550d74ccf8",
				Name: "UI_CHALLENGES_BUDAPEST_OPP_DISGUISE_KITCHEN_STAFF_NAME",
				ImageName:
					"images/challenges/traditions/budapest_opp_disguise_kitchen_staff.jpg",
				Description:
					"UI_CHALLENGES_BUDAPEST_OPP_DISGUISE_KITCHEN_STAFF_DESC",
				Rewards: {
					MasteryXP: 1000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_EXPLORATION",
				Icon: "challenge_category_discovery",
				LocationId: "LOCATION_PARENT_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "parentlocation",
				DifficultyLevels: [],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Context: {},
					Scope: "session",
					States: {
						Start: {
							Disguise: {
								Condition: {
									$eq: [
										"$Value",
										"85971c2e-34ae-423f-9653-bc32c5f3e4f7"
									]
								},
								Transition: "Success"
							}
						}
					}
				},
				Tags: [
					"story",
					"discovery",
					"easy"
				]
			},
			{
				Id: "97ac57ae-0f09-486a-b8f7-ea8f3f614523",
				Name: "UI_CHALLENGES_BUDAPEST_OPP_DISGUISE_POLICE_NAME",
				ImageName:
					"images/challenges/traditions/budapest_opp_disguise_police.jpg",
				Description:
					"UI_CHALLENGES_BUDAPEST_OPP_DISGUISE_POLICE_DESC",
				Rewards: {
					MasteryXP: 1000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_EXPLORATION",
				Icon: "challenge_category_discovery",
				LocationId: "LOCATION_PARENT_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "parentlocation",
				DifficultyLevels: [],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Context: {},
					Scope: "session",
					States: {
						Start: {
							Disguise: {
								Condition: {
									$eq: [
										"$Value",
										"090b6cfd-0335-4ad5-8139-5c17388a1910"
									]
								},
								Transition: "Success"
							}
						}
					}
				},
				Tags: [
					"story",
					"discovery",
					"easy"
				]
			},
			{
				Id: "8ab159f2-9f0e-4d3b-b39d-e02855c209f7",
				Name: "UI_CHALLENGES_BUDAPEST_CHEMICAL_BOMB_NAME",
				ImageName:
					"images/challenges/traditions/budapest_chemical_bomb.jpg",
				Description: "UI_CHALLENGES_BUDAPEST_CHEMICAL_BOMB_DESC",
				Rewards: {
					MasteryXP: 2000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_EXPLORATION",
				Icon: "challenge_category_discovery",
				LocationId: "LOCATION_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "location",
				DifficultyLevels: [],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Context: {},
					Scope: "session",
					States: {
						Start: {
							ItemPickedUp: {
								Condition: {
									$eq: [
										"$Value.RepositoryId",
										"7f90421c-fd20-499e-8821-0950cc8995ba"
									]
								},
								Transition: "Success"
							}
						}
					}
				},
				Tags: [
					"story",
					"discovery",
					"easy"
				]
			},
			{
				Id: "32a361a2-df5e-43e4-b009-d417cbabb1ac",
				Name: "UI_CHALLENGES_BUDAPEST_AREA_DISCOVERED_NAME",
				ImageName:
					"images/challenges/traditions/area_discovered.jpg",
				Description: "UI_CHALLENGES_BUDAPEST_AREA_DISCOVERED_DESC",
				Rewards: {
					MasteryXP: 2000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_EXPLORATION",
				Icon: "challenge_category_discovery",
				LocationId: "LOCATION_PARENT_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "parentlocation",
				DifficultyLevels: [],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Constants: {
						Goal: 44
					},
					Context: {
						AreaIDs: []
					},
					ContextListeners: {
						AreaIDs: {
							type: "challengecounter",
							count: "($.AreaIDs).Count",
							total: "$.Goal",
							text: "UI_CHALLENGES_BUDAPEST_AREA_DISCOVERED_NAME"
						}
					},
					Scope: "profile",
					States: {
						Start: {
							AreaDiscovered: [
								{
									Actions: {
										$pushunique: [
											"AreaIDs",
											"$Value.RepositoryId"
										]
									}
								},
								{
									Condition: {
										$eq: [
											"($.AreaIDs).Count",
											"$.Goal"
										]
									},
									Transition: "Success"
								}
							]
						}
					}
				},
				Tags: [
					"story",
					"easy",
					"discovery"
				]
			}
		]
	},
	{
		Name: "UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_COMMUNITY",
		Image: "images/challenges/categories/feats/tile.jpg",
		Icon: "challenge_category_feats",
		CategoryId: "feats",
		Description:
			"UI_MENU_PAGE_CHALLENGE_CATEGORY_DESCRIPTION_COMMUNITY",
		OrderIndex: 2,
		Challenges: [
			{
				Id: "527adf00-af5e-42cd-a579-057e31acaae0",
				Name: "UI_CHALLENGES_TRADITIONS_DENTIST_DOOR_NAME",
				ImageName: "images/challenges/traditions/dentist_door.jpg",
				Description: "UI_UNLOCKABLE_REDACTED_DESC",
				Rewards: {
					MasteryXP: 2000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_COMMUNITY",
				Icon: "challenge_category_feats",
				LocationId: "LOCATION_PARENT_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "parentlocation",
				DifficultyLevels: [],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Context: {},
					Scope: "session",
					States: {
						Start: {
							Level_Setup_Events: {
								Condition: {
									$eq: [
										"$Value.Event_metricvalue",
										"Door_FuckyWucky"
									]
								},
								Transition: "Success"
							}
						}
					}
				},
				Tags: [
					"story",
					"easy",
					"feats"
				]
			},
			{
				Id: "f2bdddbc-e59e-4afa-82c5-f43edfb50ebe",
				Name: "UI_CHALLENGES_TRADITIONS_DOINKED_NAME",
				ImageName: "images/challenges/traditions/doinked.jpg",
				Description: "UI_UNLOCKABLE_REDACTED_DESC",
				Rewards: {
					MasteryXP: 2000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_COMMUNITY",
				Icon: "challenge_category_feats",
				LocationId: "LOCATION_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "location",
				DifficultyLevels: [],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Scope: "session",
					States: {
						Start: {
							FRITZDOINKED: {
								Transition: "ConfirmKill"
							}
						},
						ConfirmKill: {
							Kill: {
								Condition: {
									$and: [
										{
											$eq: [
												"$Value.RepositoryId",
												"4678f98b-8bb9-483c-882d-338349a94123"
											]
										},
										{
											$eq: [
												"$Value.KillMethodStrict",
												"accident_drown"
											]
										}
									]
								},
								Transition: "Success"
							},
							DOINKTIMEOUT: {
								Transition: "Start"
							}
						}
					}
				},
				Tags: [
					"story",
					"easy",
					"feats"
				]
			},
			{
				Id: "515435b4-2c32-4f7f-b392-25ac789c82a5",
				Name: "UI_CHALLENGES_TRADITIONS_SWIMWEAR_NAME",
				ImageName: "images/challenges/traditions/swimwear.jpg",
				Description: "UI_CHALLENGES_TRADITIONS_SWIMWEAR_DESC",
				Rewards: {
					MasteryXP: 2000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_COMMUNITY",
				Icon: "challenge_category_feats",
				LocationId: "LOCATION_PARENT_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "parentlocation",
				DifficultyLevels: [],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Scope: "session",
					States: {
						Start: {
							StartingSuit: {
								Condition: {
									$eq: [
										"$Value",
										"00df8c42-2f8f-492f-b03c-23257b4adc2c"
									]
								},
								Transition: "Primed"
							},
							Disguise: {
								Condition: {
									$eq: [
										"$Value",
										"00df8c42-2f8f-492f-b03c-23257b4adc2c"
									]
								},
								Transition: "Primed"
							}
						},
						Primed: {
							exit_gate: {
								Transition: "Success"
							},
							Disguise: {
								Condition: {
									$not: {
										$eq: [
											"$Value",
											"00df8c42-2f8f-492f-b03c-23257b4adc2c"
										]
									}
								},
								Transition: "Start"
							}
						}
					}
				},
				Tags: [
					"story",
					"easy",
					"feats"
				]
			},
			{
				Id: "034eeb3e-35a0-4374-80dd-01f6f9bd8fa2",
				Name: "UI_CHALLENGES_TRADITIONS_ROOM_SERVICE_NAME",
				ImageName: "images/opportunities/traditions/towels.jpg",
				Description: "UI_CHALLENGES_TRADITIONS_ROOM_SERVICE_DESC",
				Rewards: {
					MasteryXP: 2000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_COMMUNITY",
				Icon: "challenge_category_feats",
				LocationId: "LOCATION_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "location",
				DifficultyLevels: [],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Constants: {
						Target: "10188f44-6e26-481a-9c1d-bf2b2de017b7"
					},
					Scope: "session",
					States: {
						Start: {
							OpportunityEvents: {
								Condition: {
									$and: [
										{
											$eq: [
												"$Value.RepositoryId",
												"$.Target"
											]
										},
										{
											$eq: [
												"$Value.Event",
												"Completed"
											]
										}
									]
								},
								Transition: "Success"
							}
						}
					}
				},
				Tags: [
					"story",
					"easy",
					"feats"
				]
			},
			{
				Id: "22051b01-0fc1-42f0-91ae-e41cd3deca93",
				Name: "UI_CHALLENGES_TRADITIONS_TOWEL_DELIVERY_NAME",
				ImageName:
					"images/challenges/traditions/towel_delivery.jpg",
				Description:
					"UI_CHALLENGES_TRADITIONS_TOWEL_DELIVERY_DESC",
				Rewards: {
					MasteryXP: 1000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_COMMUNITY",
				Icon: "challenge_category_feats",
				LocationId: "LOCATION_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "location",
				DifficultyLevels: [],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Context: {},
					Scope: "session",
					States: {
						Start: {
							Level_Setup_Events: {
								Condition: {
									$eq: [
										"$Value.Event_metricvalue",
										"Towels_Delivered"
									]
								},
								Transition: "Success"
							}
						}
					}
				},
				Tags: [
					"story",
					"easy",
					"feats"
				]
			},
			{
				Id: "060f4f53-d908-47ee-8d07-218eebfc8f99",
				Name: "UI_CHALLENGES_TRADITIONS_DEVROOM_NAME",
				ImageName: "images/challenges/traditions/devroom.jpg",
				Description: "UI_CHALLENGES_TRADITIONS_DEVROOM_DESC",
				Rewards: {
					MasteryXP: 4000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_COMMUNITY",
				Icon: "challenge_category_feats",
				LocationId: "LOCATION_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "location",
				DifficultyLevels: [],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Context: {},
					Scope: "session",
					States: {
						Start: {
							Level_Setup_Events: {
								Condition: {
									$eq: [
										"$Value.Event_metricvalue",
										"Devroom"
									]
								},
								Transition: "Success"
							}
						}
					}
				},
				Tags: [
					"story",
					"easy",
					"feats"
				]
			},
			{
				Id: "9f79a521-508f-410f-8b07-6356010627cc",
				Name: "UI_CHALLENGES_TRADITIONS_BUY_SUIT_GREY_NAME",
				ImageName:
					"images/challenges/traditions/buy_suit_grey.jpg",
				Description: "UI_CHALLENGES_TRADITIONS_BUY_SUIT_GREY_DESC",
				Rewards: {
					MasteryXP: 2000
				},
				Drops: [
					"TOKEN_OUTFIT_REWARD_SZURKE"
				],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_COMMUNITY",
				Icon: "challenge_category_feats",
				LocationId: "LOCATION_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "contract",
				DifficultyLevels: [],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Scope: "session",
					States: {
						Start: {
							Level_Setup_Events: {
								Condition: {
									$eq: [
										"$Value.Event_metricvalue",
										"GraySuitBought"
									]
								},
								Transition: "Success"
							}
						}
					}
				},
				Tags: [
					"story",
					"easy",
					"feats"
				],
				InclusionData: {
					ContractIds: [
						"8ca492f0-f5c0-4d8f-8f3d-414604464428"
					]
				}
			},
			{
				Id: "95d8614a-6bcc-4700-b538-fb314c2d95af",
				Name: "UI_CHALLENGES_TRADITIONS_BUY_SUIT_BLACK_NAME",
				ImageName:
					"images/challenges/traditions/buy_suit_black.jpg",
				Description:
					"UI_CHALLENGES_TRADITIONS_BUY_SUIT_BLACK_DESC",
				Rewards: {
					MasteryXP: 2000
				},
				Drops: [
					"TOKEN_OUTFIT_REWARD_FEKETE"
				],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_COMMUNITY",
				Icon: "challenge_category_feats",
				LocationId: "LOCATION_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "contract",
				DifficultyLevels: [],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Scope: "session",
					States: {
						Start: {
							Level_Setup_Events: {
								Condition: {
									$eq: [
										"$Value.Event_metricvalue",
										"BlackSuitBought"
									]
								},
								Transition: "Success"
							}
						}
					}
				},
				Tags: [
					"story",
					"easy",
					"feats"
				],
				InclusionData: {
					ContractIds: [
						"8ca492f0-f5c0-4d8f-8f3d-414604464428"
					]
				}
			},
			{
				Id: "bcdf5899-4c82-4ad8-9444-93f22168e31f",
				Name: "UI_CHALLENGES_TRADITIONS_SHOOT_GHOST_NAME",
				ImageName: "images/challenges/traditions/shoot_ghost.jpg",
				Description: "UI_CHALLENGES_TRADITIONS_SHOOT_GHOST_DESC",
				Rewards: {
					MasteryXP: 2000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_COMMUNITY",
				Icon: "challenge_category_feats",
				LocationId: "LOCATION_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "contract",
				DifficultyLevels: [],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Scope: "session",
					States: {
						Start: {
							Level_Setup_Events: {
								Condition: {
									$eq: [
										"$Value.Event_metricvalue",
										"Ghost_Shot"
									]
								},
								Transition: "Success"
							}
						}
					}
				},
				Tags: [
					"story",
					"easy",
					"feats"
				],
				InclusionData: {
					ContractIds: [
						"124b6964-b3bb-4457-b085-08f9a7dc7fb7"
					]
				}
			},
			{
				Id: "70b7d4ab-ccde-454d-86f7-952153b88ab6",
				Name: "UI_CHALLENGES_TRADITIONS_CRAFT_GUN_NAME",
				ImageName: "images/challenges/traditions/craft_gun.jpg",
				Description: "UI_CHALLENGES_TRADITIONS_CRAFT_GUN_DESC",
				Rewards: {
					MasteryXP: 2000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_COMMUNITY",
				Icon: "challenge_category_feats",
				LocationId: "LOCATION_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "location",
				DifficultyLevels: [],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Scope: "session",
					States: {
						Start: {
							Level_Setup_Events: {
								Condition: {
									$eq: [
										"$Value.Event_metricvalue",
										"Crafted_Gun"
									]
								},
								Transition: "Success"
							}
						}
					}
				},
				Tags: [
					"story",
					"easy",
					"feats"
				]
			},
			{
				Id: "1e5aa001-ce24-4b64-b372-3d45545e65ad",
				Name: "UI_CHALLENGES_TRADITIONS_BOMB_NO_CASE_NAME",
				ImageName: "images/challenges/traditions/bomb_no_case.jpg",
				Description: "UI_CHALLENGES_TRADITIONS_BOMB_NO_CASE_DESC",
				Rewards: {
					MasteryXP: 4000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_COMMUNITY",
				Icon: "challenge_category_feats",
				LocationId: "LOCATION_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "location",
				DifficultyLevels: [],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Scope: "session",
					Context: {},
					States: {
						Start: {
							BOMBSTOREDINCASE: {
								Transition: "Failure"
							},
							ExitInventory: {
								Condition: {
									$and: [
										{
											$any: {
												in: "$Value",
												"?": {
													$eq: [
														"$.#.RepositoryId",
														"7f90421c-fd20-499e-8821-0950cc8995ba"
													]
												}
											}
										},
										{
											$not: {
												$any: {
													in: "$Value",
													"?": {
														$eq: [
															"$.#.RepositoryId",
															"4374ae78-abf1-4217-ac3c-adb66931533b"
														]
													}
												}
											}
										}
									]
								},
								Transition: "Success"
							}
						}
					}
				},
				Tags: [
					"story",
					"easy",
					"feats"
				]
			},
			{
				Id: "03b735a3-9e92-4105-9a39-27f2b548ed9c",
				Name: "UI_CHALLENGES_TRADITIONS_SPA_DAY_NAME",
				ImageName: "images/challenges/traditions/spa_day.jpg",
				Description: "UI_CHALLENGES_TRADITIONS_SPA_DAY_DESC",
				Rewards: {
					MasteryXP: 1000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_COMMUNITY",
				Icon: "challenge_category_feats",
				LocationId: "LOCATION_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "location",
				DifficultyLevels: [],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Constants: {
						Goal: 3,
						RequiredOutfit:
							"00df8c42-2f8f-492f-b03c-23257b4adc2c"
					},
					Context: {
						EventsSeen: [],
						CurrentOutfit: ""
					},
					ContextListeners: {
						EventsSeen: {
							type: "challengecounter",
							count: "($.EventsSeen).Count",
							total: "$.Goal"
						}
					},
					Scope: "session",
					States: {
						Start: {
							ContractStart: {
								Actions: {
									$set: [
										"CurrentOutfit",
										"$Value.Disguise"
									]
								}
							},
							Disguise: {
								Actions: {
									$set: [
										"CurrentOutfit",
										"$Value"
									]
								}
							},
							"47_SHOWERING": [
								{
									Condition: {
										$eq: [
											"$.CurrentOutfit",
											"$.RequiredOutfit"
										]
									},
									Actions: {
										$pushunique: [
											"EventsSeen",
											"EventOne"
										]
									}
								},
								{
									Condition: {
										$eq: [
											"($.EventsSeen).Count",
											"$.Goal"
										]
									},
									Transition: "Success"
								}
							],
							"47_IN_POOL": [
								{
									Condition: {
										$eq: [
											"$.CurrentOutfit",
											"$.RequiredOutfit"
										]
									},
									Actions: {
										$pushunique: [
											"EventsSeen",
											"EventTwo"
										]
									}
								},
								{
									Condition: {
										$eq: [
											"($.EventsSeen).Count",
											"$.Goal"
										]
									},
									Transition: "Success"
								}
							],
							"47_IN_SAUNA": [
								{
									Condition: {
										$eq: [
											"$.CurrentOutfit",
											"$.RequiredOutfit"
										]
									},
									Actions: {
										$pushunique: [
											"EventsSeen",
											"EventThree"
										]
									}
								},
								{
									Condition: {
										$eq: [
											"($.EventsSeen).Count",
											"$.Goal"
										]
									},
									Transition: "Success"
								}
							]
						}
					}
				},
				Tags: [
					"story",
					"easy",
					"feats"
				]
			},
			{
				Id: "03b2587e-a7bb-4314-9934-aab0361d3946",
				Name: "UI_CHALLENGES_TRADITIONS_CHIPS_NAME",
				ImageName: "images/challenges/traditions/chips.jpg",
				Description: "UI_CHALLENGES_TRADITIONS_CHIPS_DESC",
				Rewards: {
					MasteryXP: 2000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_COMMUNITY",
				Icon: "challenge_category_feats",
				LocationId: "LOCATION_PARENT_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "parentlocation",
				DifficultyLevels: [],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Constants: {
						Goal: 200000
					},
					Context: {
						TotalEarned: 0
					},
					ContextListeners: {
						TotalEarned: {
							type: "challengecounter",
							count: "$.TotalEarned",
							total: "$.Goal"
						}
					},
					Scope: "profile",
					States: {
						Start: {
							WonChips: [
								{
									Actions: {
										$inc: [
											"TotalEarned",
											"$Value.Chips"
										]
									}
								},
								{
									Condition: {
										$ge: [
											"$.TotalEarned",
											"$.Goal"
										]
									},
									Actions: {
										$set: [
											"TotalEarned",
											"$.Goal"
										]
									},
									Transition: "Success"
								}
							]
						}
					}
				},
				Tags: [
					"story",
					"easy",
					"feats"
				]
			}
		]
	},
	{
		Name: "UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_PROFESSIONAL",
		Image: "images/challenges/categories/targets/tile.jpg",
		Icon: "challenge_category_targets",
		CategoryId: "targets",
		Description:
			"UI_MENU_PAGE_CHALLENGE_CATEGORY_DESCRIPTION_PROFESSIONAL",
		OrderIndex: 3,
		Challenges: [
			{
				Id: "9c9ad720-5cc7-47bd-8170-ebb03156fce4",
				Name: "UI_CHALLENGES_TRADITIONS_FRANTZ_FUCHS_NAME",
				ImageName:
					"images/challenges/traditions/traditions_frantz.jpg",
				Description: "UI_CHALLENGES_TRADITIONS_FRANTZ_FUCHS_DESC",
				Rewards: {
					MasteryXP: 4000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_PROFESSIONAL",
				Icon: "challenge_category_targets",
				LocationId: "LOCATION_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "location",
				DifficultyLevels: [],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Context: {},
					Scope: "session",
					States: {
						Start: {
							Kill: {
								Condition: {
									$eq: [
										"$Value.RepositoryId",
										"7a43073b-f3cc-42d6-92b7-ad6e1a46ccea"
									]
								},
								Transition: "Success"
							}
						}
					}
				},
				Tags: [
					"story",
					"hard",
					"targets"
				]
			},
			{
				Id: "04e0eb8f-7b51-4db6-ad3b-406030161b90",
				Name: "UI_CHALLENGES_TRADITIONS_FRITZ_FUCHS_NAME",
				ImageName:
					"images/challenges/traditions/traditions_fritz.jpg",
				Description: "UI_CHALLENGES_TRADITIONS_FRITZ_FUCHS_DESC",
				Rewards: {
					MasteryXP: 4000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_PROFESSIONAL",
				Icon: "challenge_category_targets",
				LocationId: "LOCATION_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "location",
				DifficultyLevels: [],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Context: {},
					Scope: "session",
					States: {
						Start: {
							Kill: {
								Condition: {
									$eq: [
										"$Value.RepositoryId",
										"4678f98b-8bb9-483c-882d-338349a94123"
									]
								},
								Transition: "Success"
							}
						}
					}
				},
				Tags: [
					"story",
					"hard",
					"targets"
				]
			}
		]
	},
	{
		Name: "UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_CLASSIC",
		Image: "images/challenges/categories/classic/tile.jpg",
		Icon: "profile",
		CategoryId: "classic",
		Description: "",
		OrderIndex: 4,
		Challenges: [
			{
				Id: "274c6341-1159-4c8e-a0da-96aaaf0dc6b4",
				Name: "UI_CHALLENGES_TRADITIONS_SUIT_ONLY_DIFFICULTY_EASY_NAME",
				ImageName:
					"images/challenges/profile_challenges/classics_normal_47_suit_only.jpg",
				Description:
					"UI_CHALLENGES_TRADITIONS_SUIT_ONLY_DIFFICULTY_EASY_DESC",
				Rewards: {
					MasteryXP: 4000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_CLASSIC",
				Icon: "profile",
				LocationId: "LOCATION_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "location",
				DifficultyLevels: [
					"easy"
				],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Scope: "session",
					Context: {},
					States: {
						Start: {
							ContractStart: [
								{
									Condition: {
										$eq: [
											"$Value.IsHitmanSuit",
											false
										]
									},
									Transition: "Failure"
								}
							],
							Disguise: {
								Transition: "Failure"
							},
							ContractEnd: {
								Transition: "Success"
							}
						}
					}
				},
				Tags: [
					"story",
					"hard",
					"classic",
					"difficulty_easy"
				]
			},
			{
				Id: "2811bb7f-936b-496b-b4a7-2f225d46d9a9",
				Name: "UI_CHALLENGES_TRADITIONS_SNIPER_ASSASSIN_DIFFICULTY_EASY_NAME",
				ImageName:
					"images/challenges/profile_challenges/classics_normal_47_sniper_assassin.jpg",
				Description:
					"UI_CHALLENGES_TRADITIONS_SNIPER_ASSASSIN_DIFFICULTY_EASY_DESC",
				Rewards: {
					MasteryXP: 4000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_CLASSIC",
				Icon: "profile",
				LocationId: "LOCATION_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "location",
				DifficultyLevels: [
					"easy"
				],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Context: {
						Witnesses: [],
						Targets: [],
						RecordingDestroyed: true,
						SniperKillSierraCar: false
					},
					Scope: "session",
					States: {
						Start: {
							ContractEnd: {
								Condition: {
									$and: [
										{
											$eq: [
												true,
												"$.RecordingDestroyed"
											]
										},
										{
											$all: {
												in: "$.Witnesses",
												"?": {
													$any: {
														in: "$.Targets",
														"?": {
															$eq: [
																"$.#",
																"$.##"
															]
														}
													}
												}
											}
										}
									]
								},
								Transition: "Success"
							},
							Witnesses: {
								Condition: {
									$any: {
										in: "$Value",
										"?": {
											$pushunique: [
												"Witnesses",
												"$.#"
											]
										}
									}
								}
							},
							Spotted: {
								Condition: {
									$any: {
										in: "$Value",
										"?": {
											$pushunique: [
												"Witnesses",
												"$.#"
											]
										}
									}
								}
							},
							SniperKillSierraCar: {
								$set: [
									"SniperKillSierraCar",
									true
								]
							},
							Kill: [
								{
									Condition: {
										$or: [
											{
												$and: [
													{
														$not: {
															$contains: [
																"$Value.KillItemCategory",
																"sniperrifle"
															]
														}
													},
													{
														$eq: [
															"$Value.IsTarget",
															true
														]
													},
													{
														$or: [
															{
																$not: {
																	$eq: [
																		"$Value.RepositoryId",
																		"c0ab162c-1502-40d5-801f-c5471289d6b7"
																	]
																}
															},
															{
																$and: [
																	{
																		$eq: [
																			"$Value.RepositoryId",
																			"c0ab162c-1502-40d5-801f-c5471289d6b7"
																		]
																	},
																	{
																		$eq: [
																			"$.SniperKillSierraCar",
																			false
																		]
																	}
																]
															}
														]
													}
												]
											},
											{
												$and: [
													{
														$eq: [
															"$Value.IsTarget",
															false
														]
													},
													{
														$not: {
															$eq: [
																"$Value.KillContext",
																1
															]
														}
													}
												]
											}
										]
									},
									Transition: "Failure"
								},
								{
									Condition: {
										$and: [
											{
												$eq: [
													"$Value.IsTarget",
													false
												]
											},
											{
												$eq: [
													"$Value.KillContext",
													1
												]
											}
										]
									},
									Actions: {
										$pushunique: [
											"Targets",
											"$Value.RepositoryId"
										]
									}
								},
								{
									Condition: {
										$eq: [
											"$Value.IsTarget",
											true
										]
									},
									Actions: {
										$pushunique: [
											"Targets",
											"$Value.RepositoryId"
										]
									}
								}
							],
							CrowdNPC_Died: {
								Transition: "Failure"
							},
							SecuritySystemRecorder: [
								{
									Actions: {
										$set: [
											"RecordingDestroyed",
											false
										]
									},
									Condition: {
										$eq: [
											"$Value.event",
											"spotted"
										]
									}
								},
								{
									Actions: {
										$set: [
											"RecordingDestroyed",
											true
										]
									},
									Condition: {
										$or: [
											{
												$eq: [
													"$Value.event",
													"erased"
												]
											},
											{
												$eq: [
													"$Value.event",
													"destroyed"
												]
											}
										]
									}
								}
							]
						}
					}
				},
				Tags: [
					"story",
					"hard",
					"sniper",
					"classic",
					"difficulty_easy"
				]
			},
			{
				Id: "1bba9f66-9d3d-4621-956c-39038123483f",
				Name: "UI_CHALLENGES_TRADITIONS_SILENT_ASSASSIN_DIFFICULTY_EASY_NAME",
				ImageName:
					"images/challenges/profile_challenges/classics_normal_47_silent_assassin.jpg",
				Description:
					"UI_CHALLENGES_TRADITIONS_SILENT_ASSASSIN_DIFFICULTY_EASY_DESC",
				Rewards: {
					MasteryXP: 4000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_CLASSIC",
				Icon: "profile",
				LocationId: "LOCATION_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "location",
				DifficultyLevels: [
					"easy"
				],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Context: {
						Witnesses: [],
						KilledTargets: [],
						RecordingDestroyed: true,
						LastAccidentTime: 0
					},
					Scope: "session",
					States: {
						Start: {
							ContractEnd: {
								Condition: {
									$and: [
										{
											$eq: [
												true,
												"$.RecordingDestroyed"
											]
										},
										{
											$all: {
												in: "$.Witnesses",
												"?": {
													$any: {
														in: "$.KilledTargets",
														"?": {
															$eq: [
																"$.#",
																"$.##"
															]
														}
													}
												}
											}
										}
									]
								},
								Transition: "Success"
							},
							AccidentBodyFound: {
								$set: [
									"LastAccidentTime",
									"$Timestamp"
								]
							},
							Witnesses: {
								Condition: {
									$any: {
										in: "$Value",
										"?": {
											$pushunique: [
												"Witnesses",
												"$.#"
											]
										}
									}
								}
							},
							Spotted: {
								Condition: {
									$any: {
										in: "$Value",
										"?": {
											$pushunique: [
												"Witnesses",
												"$.#"
											]
										}
									}
								}
							},
							Kill: [
								{
									Condition: {
										$and: [
											{
												$eq: [
													"$Value.IsTarget",
													false
												]
											},
											{
												$not: {
													$eq: [
														"$Value.KillContext",
														1
													]
												}
											}
										]
									},
									Transition: "Failure"
								},
								{
									Condition: {
										$and: [
											{
												$eq: [
													"$Value.IsTarget",
													false
												]
											},
											{
												$eq: [
													"$Value.KillContext",
													1
												]
											}
										]
									},
									Actions: {
										$pushunique: [
											"KilledTargets",
											"$Value.RepositoryId"
										]
									}
								},
								{
									Condition: {
										$eq: [
											"$Value.IsTarget",
											true
										]
									},
									Actions: {
										$pushunique: [
											"KilledTargets",
											"$Value.RepositoryId"
										]
									}
								}
							],
							CrowdNPC_Died: {
								Transition: "Failure"
							},
							MurderedBodySeen: [
								{
									Condition: {
										$eq: [
											"$Value.IsWitnessTarget",
											true
										]
									},
									Actions: {
										$pushunique: [
											"Witnesses",
											"$Value.Witness"
										]
									}
								},
								{
									Condition: {
										$and: [
											{
												$eq: [
													"$Value.IsWitnessTarget",
													false
												]
											},
											{
												$not: {
													$eq: [
														"$.LastAccidentTime",
														"$Timestamp"
													]
												}
											}
										]
									},
									Transition: "Failure"
								}
							],
							SecuritySystemRecorder: [
								{
									Actions: {
										$set: [
											"RecordingDestroyed",
											false
										]
									},
									Condition: {
										$eq: [
											"$Value.event",
											"spotted"
										]
									}
								},
								{
									Actions: {
										$set: [
											"RecordingDestroyed",
											true
										]
									},
									Condition: {
										$or: [
											{
												$eq: [
													"$Value.event",
													"erased"
												]
											},
											{
												$eq: [
													"$Value.event",
													"destroyed"
												]
											}
										]
									}
								}
							]
						}
					}
				},
				Tags: [
					"story",
					"hard",
					"classic",
					"difficulty_easy"
				]
			},
			{
				Id: "38c3fd4f-d4e4-4b28-a8fa-e623bf54b319",
				Name: "UI_CHALLENGES_TRADITIONS_BIG5_EASY_NAME",
				ImageName:
					"Images/Challenges/profile_challenges/classics_location_normal.jpg",
				Description: "UI_CHALLENGES_TRADITIONS_BIG5_EASY_DESC",
				Rewards: {
					MasteryXP: 4000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_CLASSIC",
				Icon: "profile",
				LocationId: "LOCATION_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "location",
				DifficultyLevels: [
					"easy"
				],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Constants: {
						RequiredChallenges: [
							"1bba9f66-9d3d-4621-956c-39038123483f",
							"411b848c-5a71-45bb-a7fb-c4407a08a641",
							"2811bb7f-936b-496b-b4a7-2f225d46d9a9",
							"274c6341-1159-4c8e-a0da-96aaaf0dc6b4"
						]
					},
					Context: {
						CompletedChallenges: []
					},
					ContextListeners: {
						CompletedChallenges: {
							comparand: "$.RequiredChallenges",
							type: "challengetree"
						}
					},
					Scope: "hit",
					States: {
						Start: {
							ChallengeCompleted: [
								{
									$pushunique: [
										"CompletedChallenges",
										"$Value.ChallengeId"
									]
								},
								{
									Condition: {
										$all: {
											"?": {
												$any: {
													"?": {
														$eq: [
															"$.#",
															"$.##"
														]
													},
													in: "$.CompletedChallenges"
												}
											},
											in: "$.RequiredChallenges"
										}
									},
									Transition: "Success"
								}
							]
						}
					}
				},
				Tags: [
					"story",
					"hard",
					"difficulty_easy",
					"classic"
				]
			},
			{
				Id: "411b848c-5a71-45bb-a7fb-c4407a08a641",
				Name: "UI_CHALLENGES_TRADITIONS_SILENT_ASSASSIN_SUIT_DIFFICULTY_EASY_NAME",
				ImageName:
					"images/challenges/profile_challenges/classics_normal_47_sa_suit.jpg",
				Description:
					"UI_CHALLENGES_TRADITIONS_SILENT_ASSASSIN_SUIT_DIFFICULTY_EASY_DESC",
				Rewards: {
					MasteryXP: 4000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_CLASSIC",
				Icon: "profile",
				LocationId: "LOCATION_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "location",
				DifficultyLevels: [
					"easy"
				],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Context: {
						Witnesses: [],
						Targets: [],
						RecordingDestroyed: true,
						LastAccidentTime: 0
					},
					Scope: "session",
					States: {
						Start: {
							ContractEnd: {
								Condition: {
									$and: [
										{
											$eq: [
												true,
												"$.RecordingDestroyed"
											]
										},
										{
											$all: {
												in: "$.Witnesses",
												"?": {
													$any: {
														in: "$.Targets",
														"?": {
															$eq: [
																"$.#",
																"$.##"
															]
														}
													}
												}
											}
										}
									]
								},
								Transition: "Success"
							},
							AccidentBodyFound: {
								$set: [
									"LastAccidentTime",
									"$Timestamp"
								]
							},
							Witnesses: {
								Condition: {
									$any: {
										in: "$Value",
										"?": {
											$pushunique: [
												"Witnesses",
												"$.#"
											]
										}
									}
								}
							},
							Spotted: {
								Condition: {
									$any: {
										in: "$Value",
										"?": {
											$pushunique: [
												"Witnesses",
												"$.#"
											]
										}
									}
								}
							},
							ContractStart: [
								{
									Condition: {
										$eq: [
											"$Value.IsHitmanSuit",
											false
										]
									},
									Transition: "Failure"
								}
							],
							Kill: [
								{
									Condition: {
										$and: [
											{
												$eq: [
													"$Value.IsTarget",
													false
												]
											},
											{
												$not: {
													$eq: [
														"$Value.KillContext",
														1
													]
												}
											}
										]
									},
									Transition: "Failure"
								},
								{
									Condition: {
										$and: [
											{
												$eq: [
													"$Value.IsTarget",
													false
												]
											},
											{
												$eq: [
													"$Value.KillContext",
													1
												]
											}
										]
									},
									Actions: {
										$pushunique: [
											"Targets",
											"$Value.RepositoryId"
										]
									}
								},
								{
									Condition: {
										$eq: [
											"$Value.IsTarget",
											true
										]
									},
									Actions: {
										$pushunique: [
											"Targets",
											"$Value.RepositoryId"
										]
									}
								}
							],
							CrowdNPC_Died: {
								Transition: "Failure"
							},
							MurderedBodySeen: [
								{
									Condition: {
										$eq: [
											"$Value.IsWitnessTarget",
											true
										]
									},
									Actions: {
										$pushunique: [
											"Witnesses",
											"$Value.Witness"
										]
									}
								},
								{
									Condition: {
										$and: [
											{
												$eq: [
													"$Value.IsWitnessTarget",
													false
												]
											},
											{
												$not: {
													$eq: [
														"$.LastAccidentTime",
														"$Timestamp"
													]
												}
											}
										]
									},
									Transition: "Failure"
								}
							],
							SecuritySystemRecorder: [
								{
									Actions: {
										$set: [
											"RecordingDestroyed",
											false
										]
									},
									Condition: {
										$eq: [
											"$Value.event",
											"spotted"
										]
									}
								},
								{
									Actions: {
										$set: [
											"RecordingDestroyed",
											true
										]
									},
									Condition: {
										$or: [
											{
												$eq: [
													"$Value.event",
													"erased"
												]
											},
											{
												$eq: [
													"$Value.event",
													"destroyed"
												]
											}
										]
									}
								}
							],
							Disguise: {
								Transition: "Failure"
							}
						}
					}
				},
				Tags: [
					"story",
					"hard",
					"suitonly",
					"classic",
					"difficulty_easy"
				]
			},
			{
				Id: "cd4ed910-a038-4a7a-a53e-0dd5218b294a",
				Name: "UI_CHALLENGES_TRADITIONS_SUIT_ONLY_DIFFICULTY_EASY_NAME",
				ImageName:
					"images/challenges/profile_challenges/classics_normal_47_suit_only.jpg",
				Description:
					"UI_CHALLENGES_TRADITIONS_COTC_SUIT_ONLY_DIFFICULTY_EASY_DESC",
				Rewards: {
					MasteryXP: 4000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_CLASSIC",
				Icon: "profile",
				LocationId: "LOCATION_BUDAPEST_CONVENTION",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "location",
				DifficultyLevels: [
					"easy"
				],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Scope: "session",
					Context: {},
					States: {
						Start: {
							ContractStart: [
								{
									Condition: {
										$eq: [
											"$Value.IsHitmanSuit",
											false
										]
									},
									Transition: "Failure"
								}
							],
							Disguise: {
								Transition: "Failure"
							},
							ContractEnd: {
								Transition: "Success"
							}
						}
					}
				},
				Tags: [
					"story",
					"hard",
					"classic",
					"difficulty_easy"
				]
			},
			{
				Id: "4b2d6097-adaa-48ac-aedd-dca470bc65b3",
				Name: "UI_CHALLENGES_TRADITIONS_SNIPER_ASSASSIN_DIFFICULTY_EASY_NAME",
				ImageName:
					"images/challenges/profile_challenges/classics_normal_47_sniper_assassin.jpg",
				Description:
					"UI_CHALLENGES_TRADITIONS_COTC_SNIPER_ASSASSIN_DIFFICULTY_EASY_DESC",
				Rewards: {
					MasteryXP: 4000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_CLASSIC",
				Icon: "profile",
				LocationId: "LOCATION_BUDAPEST_CONVENTION",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "location",
				DifficultyLevels: [
					"easy"
				],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Context: {
						Witnesses: [],
						Targets: [],
						RecordingDestroyed: true,
						SniperKillSierraCar: false
					},
					Scope: "session",
					States: {
						Start: {
							ContractEnd: {
								Condition: {
									$and: [
										{
											$eq: [
												true,
												"$.RecordingDestroyed"
											]
										},
										{
											$all: {
												in: "$.Witnesses",
												"?": {
													$any: {
														in: "$.Targets",
														"?": {
															$eq: [
																"$.#",
																"$.##"
															]
														}
													}
												}
											}
										}
									]
								},
								Transition: "Success"
							},
							Witnesses: {
								Condition: {
									$any: {
										in: "$Value",
										"?": {
											$pushunique: [
												"Witnesses",
												"$.#"
											]
										}
									}
								}
							},
							Spotted: {
								Condition: {
									$any: {
										in: "$Value",
										"?": {
											$pushunique: [
												"Witnesses",
												"$.#"
											]
										}
									}
								}
							},
							SniperKillSierraCar: {
								$set: [
									"SniperKillSierraCar",
									true
								]
							},
							Kill: [
								{
									Condition: {
										$or: [
											{
												$and: [
													{
														$not: {
															$contains: [
																"$Value.KillItemCategory",
																"sniperrifle"
															]
														}
													},
													{
														$eq: [
															"$Value.IsTarget",
															true
														]
													},
													{
														$or: [
															{
																$not: {
																	$eq: [
																		"$Value.RepositoryId",
																		"c0ab162c-1502-40d5-801f-c5471289d6b7"
																	]
																}
															},
															{
																$and: [
																	{
																		$eq: [
																			"$Value.RepositoryId",
																			"c0ab162c-1502-40d5-801f-c5471289d6b7"
																		]
																	},
																	{
																		$eq: [
																			"$.SniperKillSierraCar",
																			false
																		]
																	}
																]
															}
														]
													}
												]
											},
											{
												$and: [
													{
														$eq: [
															"$Value.IsTarget",
															false
														]
													},
													{
														$not: {
															$eq: [
																"$Value.KillContext",
																1
															]
														}
													}
												]
											}
										]
									},
									Transition: "Failure"
								},
								{
									Condition: {
										$and: [
											{
												$eq: [
													"$Value.IsTarget",
													false
												]
											},
											{
												$eq: [
													"$Value.KillContext",
													1
												]
											}
										]
									},
									Actions: {
										$pushunique: [
											"Targets",
											"$Value.RepositoryId"
										]
									}
								},
								{
									Condition: {
										$eq: [
											"$Value.IsTarget",
											true
										]
									},
									Actions: {
										$pushunique: [
											"Targets",
											"$Value.RepositoryId"
										]
									}
								}
							],
							CrowdNPC_Died: {
								Transition: "Failure"
							},
							SecuritySystemRecorder: [
								{
									Actions: {
										$set: [
											"RecordingDestroyed",
											false
										]
									},
									Condition: {
										$eq: [
											"$Value.event",
											"spotted"
										]
									}
								},
								{
									Actions: {
										$set: [
											"RecordingDestroyed",
											true
										]
									},
									Condition: {
										$or: [
											{
												$eq: [
													"$Value.event",
													"erased"
												]
											},
											{
												$eq: [
													"$Value.event",
													"destroyed"
												]
											}
										]
									}
								}
							]
						}
					}
				},
				Tags: [
					"story",
					"hard",
					"sniper",
					"classic",
					"difficulty_easy"
				]
			},
			{
				Id: "d1fa39eb-c3e4-4d6b-b0d6-562c0062d089",
				Name: "UI_CHALLENGES_TRADITIONS_SILENT_ASSASSIN_DIFFICULTY_EASY_NAME",
				ImageName:
					"images/challenges/profile_challenges/classics_normal_47_silent_assassin.jpg",
				Description:
					"UI_CHALLENGES_TRADITIONS_COTC_SILENT_ASSASSIN_DIFFICULTY_EASY_DESC",
				Rewards: {
					MasteryXP: 4000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_CLASSIC",
				Icon: "profile",
				LocationId: "LOCATION_BUDAPEST_CONVENTION",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "location",
				DifficultyLevels: [
					"easy"
				],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Context: {
						Witnesses: [],
						KilledTargets: [],
						RecordingDestroyed: true,
						LastAccidentTime: 0
					},
					Scope: "session",
					States: {
						Start: {
							ContractEnd: {
								Condition: {
									$and: [
										{
											$eq: [
												true,
												"$.RecordingDestroyed"
											]
										},
										{
											$all: {
												in: "$.Witnesses",
												"?": {
													$any: {
														in: "$.KilledTargets",
														"?": {
															$eq: [
																"$.#",
																"$.##"
															]
														}
													}
												}
											}
										}
									]
								},
								Transition: "Success"
							},
							AccidentBodyFound: {
								$set: [
									"LastAccidentTime",
									"$Timestamp"
								]
							},
							Witnesses: {
								Condition: {
									$any: {
										in: "$Value",
										"?": {
											$pushunique: [
												"Witnesses",
												"$.#"
											]
										}
									}
								}
							},
							Spotted: {
								Condition: {
									$any: {
										in: "$Value",
										"?": {
											$pushunique: [
												"Witnesses",
												"$.#"
											]
										}
									}
								}
							},
							Kill: [
								{
									Condition: {
										$and: [
											{
												$eq: [
													"$Value.IsTarget",
													false
												]
											},
											{
												$not: {
													$eq: [
														"$Value.KillContext",
														1
													]
												}
											}
										]
									},
									Transition: "Failure"
								},
								{
									Condition: {
										$and: [
											{
												$eq: [
													"$Value.IsTarget",
													false
												]
											},
											{
												$eq: [
													"$Value.KillContext",
													1
												]
											}
										]
									},
									Actions: {
										$pushunique: [
											"KilledTargets",
											"$Value.RepositoryId"
										]
									}
								},
								{
									Condition: {
										$eq: [
											"$Value.IsTarget",
											true
										]
									},
									Actions: {
										$pushunique: [
											"KilledTargets",
											"$Value.RepositoryId"
										]
									}
								}
							],
							CrowdNPC_Died: {
								Transition: "Failure"
							},
							MurderedBodySeen: [
								{
									Condition: {
										$eq: [
											"$Value.IsWitnessTarget",
											true
										]
									},
									Actions: {
										$pushunique: [
											"Witnesses",
											"$Value.Witness"
										]
									}
								},
								{
									Condition: {
										$and: [
											{
												$eq: [
													"$Value.IsWitnessTarget",
													false
												]
											},
											{
												$not: {
													$eq: [
														"$.LastAccidentTime",
														"$Timestamp"
													]
												}
											}
										]
									},
									Transition: "Failure"
								}
							],
							SecuritySystemRecorder: [
								{
									Actions: {
										$set: [
											"RecordingDestroyed",
											false
										]
									},
									Condition: {
										$eq: [
											"$Value.event",
											"spotted"
										]
									}
								},
								{
									Actions: {
										$set: [
											"RecordingDestroyed",
											true
										]
									},
									Condition: {
										$or: [
											{
												$eq: [
													"$Value.event",
													"erased"
												]
											},
											{
												$eq: [
													"$Value.event",
													"destroyed"
												]
											}
										]
									}
								}
							]
						}
					}
				},
				Tags: [
					"story",
					"hard",
					"classic",
					"difficulty_easy"
				]
			},
			{
				Id: "a951528b-763c-4c08-94c3-3c103a7ad0f1",
				Name: "UI_CHALLENGES_TRADITIONS_BIG5_EASY_NAME",
				ImageName:
					"Images/Challenges/profile_challenges/classics_location_normal.jpg",
				Description:
					"UI_CHALLENGES_TRADITIONS_COTC_BIG5_EASY_DESC",
				Rewards: {
					MasteryXP: 4000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_CLASSIC",
				Icon: "profile",
				LocationId: "LOCATION_BUDAPEST_CONVENTION",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "location",
				DifficultyLevels: [
					"easy"
				],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Constants: {
						RequiredChallenges: [
							"d1fa39eb-c3e4-4d6b-b0d6-562c0062d089",
							"647a70ff-fd4e-47d8-9065-41d6adff5d1f",
							"4b2d6097-adaa-48ac-aedd-dca470bc65b3",
							"cd4ed910-a038-4a7a-a53e-0dd5218b294a"
						]
					},
					Context: {
						CompletedChallenges: []
					},
					ContextListeners: {
						CompletedChallenges: {
							comparand: "$.RequiredChallenges",
							type: "challengetree"
						}
					},
					Scope: "hit",
					States: {
						Start: {
							ChallengeCompleted: [
								{
									$pushunique: [
										"CompletedChallenges",
										"$Value.ChallengeId"
									]
								},
								{
									Condition: {
										$all: {
											"?": {
												$any: {
													"?": {
														$eq: [
															"$.#",
															"$.##"
														]
													},
													in: "$.CompletedChallenges"
												}
											},
											in: "$.RequiredChallenges"
										}
									},
									Transition: "Success"
								}
							]
						}
					}
				},
				Tags: [
					"story",
					"hard",
					"difficulty_easy",
					"classic"
				]
			},
			{
				Id: "647a70ff-fd4e-47d8-9065-41d6adff5d1f",
				Name: "UI_CHALLENGES_TRADITIONS_SILENT_ASSASSIN_SUIT_DIFFICULTY_EASY_NAME",
				ImageName:
					"images/challenges/profile_challenges/classics_normal_47_sa_suit.jpg",
				Description:
					"UI_CHALLENGES_TRADITIONS_COTC_SILENT_ASSASSIN_SUIT_DIFFICULTY_EASY_DESC",
				Rewards: {
					MasteryXP: 4000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName:
					"UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_CLASSIC",
				Icon: "profile",
				LocationId: "LOCATION_BUDAPEST_CONVENTION",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "location",
				DifficultyLevels: [
					"easy"
				],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Context: {
						Witnesses: [],
						Targets: [],
						RecordingDestroyed: true,
						LastAccidentTime: 0
					},
					Scope: "session",
					States: {
						Start: {
							ContractEnd: {
								Condition: {
									$and: [
										{
											$eq: [
												true,
												"$.RecordingDestroyed"
											]
										},
										{
											$all: {
												in: "$.Witnesses",
												"?": {
													$any: {
														in: "$.Targets",
														"?": {
															$eq: [
																"$.#",
																"$.##"
															]
														}
													}
												}
											}
										}
									]
								},
								Transition: "Success"
							},
							AccidentBodyFound: {
								$set: [
									"LastAccidentTime",
									"$Timestamp"
								]
							},
							Witnesses: {
								Condition: {
									$any: {
										in: "$Value",
										"?": {
											$pushunique: [
												"Witnesses",
												"$.#"
											]
										}
									}
								}
							},
							Spotted: {
								Condition: {
									$any: {
										in: "$Value",
										"?": {
											$pushunique: [
												"Witnesses",
												"$.#"
											]
										}
									}
								}
							},
							ContractStart: [
								{
									Condition: {
										$eq: [
											"$Value.IsHitmanSuit",
											false
										]
									},
									Transition: "Failure"
								}
							],
							Kill: [
								{
									Condition: {
										$and: [
											{
												$eq: [
													"$Value.IsTarget",
													false
												]
											},
											{
												$not: {
													$eq: [
														"$Value.KillContext",
														1
													]
												}
											}
										]
									},
									Transition: "Failure"
								},
								{
									Condition: {
										$and: [
											{
												$eq: [
													"$Value.IsTarget",
													false
												]
											},
											{
												$eq: [
													"$Value.KillContext",
													1
												]
											}
										]
									},
									Actions: {
										$pushunique: [
											"Targets",
											"$Value.RepositoryId"
										]
									}
								},
								{
									Condition: {
										$eq: [
											"$Value.IsTarget",
											true
										]
									},
									Actions: {
										$pushunique: [
											"Targets",
											"$Value.RepositoryId"
										]
									}
								}
							],
							CrowdNPC_Died: {
								Transition: "Failure"
							},
							MurderedBodySeen: [
								{
									Condition: {
										$eq: [
											"$Value.IsWitnessTarget",
											true
										]
									},
									Actions: {
										$pushunique: [
											"Witnesses",
											"$Value.Witness"
										]
									}
								},
								{
									Condition: {
										$and: [
											{
												$eq: [
													"$Value.IsWitnessTarget",
													false
												]
											},
											{
												$not: {
													$eq: [
														"$.LastAccidentTime",
														"$Timestamp"
													]
												}
											}
										]
									},
									Transition: "Failure"
								}
							],
							SecuritySystemRecorder: [
								{
									Actions: {
										$set: [
											"RecordingDestroyed",
											false
										]
									},
									Condition: {
										$eq: [
											"$Value.event",
											"spotted"
										]
									}
								},
								{
									Actions: {
										$set: [
											"RecordingDestroyed",
											true
										]
									},
									Condition: {
										$or: [
											{
												$eq: [
													"$Value.event",
													"erased"
												]
											},
											{
												$eq: [
													"$Value.event",
													"destroyed"
												]
											}
										]
									}
								}
							],
							Disguise: {
								Transition: "Failure"
							}
						}
					}
				},
				Tags: [
					"story",
					"hard",
					"suitonly",
					"classic",
					"difficulty_easy"
				]
			}
		]
	}
]

/**
 * @type {MasteryPackage}
 */
const budapestMastery = {
	LocationId: "LOCATION_PARENT_BUDAPEST",
	GameVersions: [
		"h3"
	],
	MaxLevel: 15,
	Drops: [
		{
			Id: "AGENCYPICKUP_TRADITIONS_PUBLIC_TOILET",
			Level: 3
		},
		{
			Id: "STARTING_LOCATION_TRADITIONS_47_SUITE",
			Level: 4
		},
		{
			Id: "PROP_CONTAINER_SUITCASE_CHEMICALBOMB_REWARD",
			Level: 5
		},
		{
			Id: "AGENCYPICKUP_TRADITIONS_UTILITY_ROOM",
			Level: 6
		},
		{
			Id: "STARTING_LOCATION_TRADITIONS_CASINO_BAR",
			Level: 7
		},
		{
			Id: "AGENCYPICKUP_TRADITIONS_UN_OFFICE",
			Level: 8
		},
		{
			Id: "FIREARMS_HERO_REVOLVER",
			Level: 9
		},
		{
			Id: "STARTING_LOCATION_TRADITIONS_KITCHEN_STAFF",
			Level: 10
		},
		{
			Id: "AGENCYPICKUP_TRADITIONS_ICEMACHINE_SHOP",
			Level: 11
		},
		{
			Id: "FIREARMS_HERO_SG220S",
			Level: 12
		},
		{
			Id: "AGENCYPICKUP_TRADITIONS_CAR_PARK_VAN",
			Level: 13
		},
		{
			Id: "STARTING_LOCATION_TRADITIONS_ATRIUM_ROOF",
			Level: 14
		},
		{
			Id: "TOKEN_OUTFIT_REWARD_TRADITIONS",
			Level: 15
		}
	]
}

/**
 * @param {Controller} controller
 */
module.exports = function TraditionsOfTheTrade(controller) {
	controller.hooks.onUserLogin.tap(
		"Traditions of the Trade",
		async (version, userId) => {
			if (
				!controller.smf.modEnabledForUser(
					userId,
					`TeamTraditions.TraditionsOfTheTrade@1.0.0`
				)
			) {
				log(
					LogLevel.ERROR,
					"[Traditions of the Trade] Mod currently not deployed, please deploy it in SMF"
				)
				return
			}

			controller.configManager.configs.LocationsData["parents"][
				"LOCATION_PARENT_BUDAPEST"
			] = {
				Id: "LOCATION_PARENT_BUDAPEST",
				Guid: "fda6cdff-4ae0-45d6-8d82-f80e2b4e647d",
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
					Icon: "images/locations/traditions/tile.jpg",
					LockedIcon: "images/locations/traditions/tile.jpg",
					DlcImage: "images/livetile/dlc/tile_hitman3.jpg",
					DlcName: "GAME_STORE_METADATA_S3_GAME_TITLE",
					IsLocked: false,
					UpcomingContent: false,
					UpcomingKey:
						"UI_MENU_LIVETILE_CONTENT_UPCOMING_HEADLINE",
					Background:
						"images/locations/traditions/background.jpg",
					Order: 75,
					LimitedLoadout: false,
					NormalLoadoutUnlock: "",
					ProgressionKey: "LOCATION_BUDAPEST",
					Season: 1,
					RequiredResources: [
						"[assembly:/_pro/scenes/missions/bangkok/scene_zika.entity].entitytemplate"
					],
					Entitlements: [
						"LOCATION_BANGKOK"
					]
				},
				DisplayNameLocKey: "UI_LOCATION_PARENT_BUDAPEST_CITY"
			}

			controller.configManager.configs.LocationsData["children"][
				"LOCATION_BUDAPEST"
			] = {
				Id: "LOCATION_BUDAPEST",
				Guid: "33edd1c0-d327-440f-92b0-f9a251f195d3",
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
					Icon: "images/locations/traditions/tile.jpg",
					LockedIcon: "images/locations/traditions/tile.jpg",
					DlcImage: "images/livetile/dlc/tile_hitman3.jpg",
					DlcName: "GAME_STORE_METADATA_S3_GAME_TITLE",
					IsLocked: false,
					UpcomingContent: false,
					UpcomingKey:
						"UI_MENU_LIVETILE_CONTENT_UPCOMING_HEADLINE",
					Background:
						"images/locations/traditions/background.jpg",
					Order: 220,
					LimitedLoadout: false,
					ProgressionKey: "LOCATION_BUDAPEST",
					Season: 1,
					CreateContractId:
						"964fd95c-789c-412c-bff5-17d276a92844",
					HideProgression: false,
					RequiredResources: [
						"[assembly:/_pro/scenes/missions/bangkok/scene_zika.entity].entitytemplate"
					],
					Entitlements: [
						"H1_LEGACY_EXPANSION"
					]
				},
				DisplayNameLocKey: "UI_LOCATION_BUDAPEST_CITY"
			}

			controller.configManager.configs.LocationsData["children"][
				"LOCATION_BUDAPEST_CONVENTION"
			] = {
				Id: "LOCATION_BUDAPEST_CONVENTION",
				Guid: "ea59fe4e-9aed-4667-b59f-695c7e33bf43",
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
					Icon: "images/locations/traditions/tile_day.jpg",
					LockedIcon: "images/locations/traditions/tile_day.jpg",
					DlcImage: "images/livetile/dlc/tile_hitman3.jpg",
					DlcName: "GAME_STORE_METADATA_S3_GAME_TITLE",
					IsLocked: false,
					UpcomingContent: false,
					UpcomingKey:
						"UI_MENU_LIVETILE_CONTENT_UPCOMING_HEADLINE",
					Background:
						"images/locations/traditions/background_day.jpg",
					Order: 230,
					LimitedLoadout: false,
					ProgressionKey: "LOCATION_BUDAPEST",
					Season: 1,
					CreateContractId:
						"964fd95c-789c-412c-bff5-17d276a92844",
					HideProgression: false,
					RequiredResources: [
						"[assembly:/_pro/scenes/missions/bangkok/scene_zika.entity].entitytemplate"
					],
					Entitlements: [
						"H1_LEGACY_EXPANSION"
					]
				},
				DisplayNameLocKey: "UI_LOCATION_BUDAPEST_CITY"
			}

			controller.configManager.configs.LocationsData["parents"] =
				Object.entries(
					controller.configManager.configs.LocationsData[
						"parents"
					]
				)
					.sort(
						(a, b) =>
							a[1]["Properties"]["Order"] -
							b[1]["Properties"]["Order"]
					)
					.reduce(
						(obj, [key, value]) => ({
							...obj,
							[key]: value
						}),
						{}
					)

			controller.missionsInLocation["h3"]["LOCATION_BUDAPEST"] = [
				"124b6964-b3bb-4457-b085-08f9a7dc7fb7",
				"8ca492f0-f5c0-4d8f-8f3d-414604464428"
			]

			controller.configManager.configs["Entrances"][
				"assembly:/_pro/scenes/missions/budapest/scene_traditions_contracts.entity"
			] = [
				"f1a49231-137a-4f18-8b77-989e041f7142",
				"840e1843-6aad-4890-81c0-a1f1d0cfa3d2",
				"cbf9dce4-04ad-4c6a-bcb7-53feaff40c31",
				"69336db3-5ba9-41a5-a87b-57958c0eda72",
				"c79c6204-1bc1-4755-8b8a-e707a6e546c1"
			]

			controller.configManager.configs["AgencyPickups"][
				"assembly:/_pro/scenes/missions/budapest/scene_traditions_contracts.entity"
			] = [
				"42ba447d-8616-4b9d-baaa-1ac48c15cee1",
				"404df0c2-fa0a-4bed-99f2-28fd094bd379",
				"4a15565b-1fca-4c5a-8ed3-a05f508b3606",
				"b982b3e7-bae8-4ab7-8c54-81db2277d2c9",
				"15daf48b-ced6-4e1c-b7e1-959ac8ebad1f"
			]

			const profileLocations =
				controller.configManager.configs["PlayerProfilePage"][
					"PlayerProfileXp"
				]["Seasons"][0]["Locations"]
			if (
				!profileLocations.some(
					(location) =>
						location.LocationId === "LOCATION_PARENT_BUDAPEST"
				)
			) {
				profileLocations.push({
					LocationId: "LOCATION_PARENT_BUDAPEST",
					Xp: 0,
					ActionXp: 0,
					LocationProgression: {
						Level: 1,
						MaxLevel: 15
					}
				})
			}

			// Add area discovered persistentBools to AreaMap
			const persistentBools = [
				"77fccd1a-f345-4339-951b-eeecbc431698",
				"8867e383-ef61-4bb0-bc49-e58f7f20c630",
				"6ec84d11-fba8-490d-85fe-64bcb26b9afe",
				"1d163209-6799-4ead-843a-73d4100e289e",
				"22b19a79-c6a8-4ecd-8f08-1ace1bf4516c",
				"03308329-300f-4ea0-b13f-546f26596820",
				"e09d18aa-f11b-4cfa-8ae4-f4832aa99e6c",
				"3906e8b0-9a95-4f8f-89d3-9e38e4aa1c83",
				"6dd12404-6d9e-49d9-88dd-442137d5bd28",
				"74ac4ea5-d5d0-4e94-9c8f-c97551d13e07",
				"b3a8ed81-0243-463a-9dae-d721a72175de",
				"02f7aa4a-c6f4-4955-a6d6-24de430e8eaf",
				"e7b9ecc7-d2fb-40f7-9f80-d88eb05de9bf",
				"e4c6eb05-2706-4d0b-b92c-13ffcc6013d0",
				"3f8f4018-74a0-4529-bf8d-764dee6047c2",
				"ffca6140-4a40-48c6-bffb-54f8cd142e5d",
				"5cda1e7b-a301-45b9-8ac0-909cf4d1bfd0",
				"1f9697b9-a785-49a7-adf7-0e2f0b4eebe2",
				"839c8d25-7a47-4280-b8e3-4c0658331d87",
				"c62d03fa-1af4-4ec9-9bf8-82b44ca14452",
				"45e438ea-12c8-4abd-a86b-7e255f56cb77",
				"10a101b3-e9ef-489f-97f1-64ec6245604a",
				"e3203608-e9b6-41e3-b324-755fdad4f16b",
				"c41198bb-19e7-486d-9d03-42dd7d54dd66",
				"87a8e7b1-07ff-413f-adf1-dd78f8357cba",
				"a7209998-f6db-45b6-ad63-7ee94c64bf7a",
				"eb5883ae-872d-475b-86e4-3ba6a5a4efa5",
				"53a30349-e22b-4c21-862f-6b746f5c3150",
				"08dd434a-b4a7-41b6-b8fd-ab15d20d5739",
				"16b8ad6b-bebc-45de-be38-bd1d87d6e360",
				"839e2e0f-6c8e-4b2f-9974-3c54d41e8281",
				"7f30e3e3-c512-4de1-bcc2-8d05b13a8db1",
				"d3f0d073-91c3-4bec-8c7c-a30291c5d58b",
				"1cc79327-42e4-4b34-b7fe-5b1a1ee0c182",
				"96f8edde-268b-4781-bc3f-4c2d484ffa7c",
				"3c46f86f-52e2-4b27-a1a3-ba331281587e",
				"1c7ee93a-5b02-42a1-b824-722919f5a365",
				"e4adcb45-85ec-443b-b071-f0a7cc61e147",
				"5191fd51-73da-4e11-a5b1-5cc4de5dfc17",
				"c348dabb-a48a-43cc-8ff3-fd4975ca423b",
				"f9e7b68f-a8ea-4cdd-b2a5-1bdf205aa803",
				"31eaf07d-f8c6-408d-ae1b-ed14b1ffea83",
				"54fae473-b7ac-47a2-8424-1a64d7e4ec3b",
				"abdc2cb0-7529-4acc-b27b-c59b74fbee5b"
			]

			// area discovered challenge UUID
			persistentBools.forEach(
				(bool) =>
					(controller.configManager.configs["AreaMap"][bool] =
						"32a361a2-df5e-43e4-b009-d417cbabb1ac")
			)

			for (const group of budapestChallenges) {
				controller.challengeService.registerGroup(
					group,
					"LOCATION_PARENT_BUDAPEST",
					"h3"
				)

				controller.challengeService.registerChallengeList(
					group.Challenges,
					group.CategoryId,
					"LOCATION_PARENT_BUDAPEST",
					"h3"
				)
			}

			const userData = getUserData(userId, version)
			if (
				!userData.Extensions.progression.Locations[
					"LOCATION_PARENT_BUDAPEST"
				]
			) {
				log(
					LogLevel.INFO,
					"[Traditions of the Trade] LOCATION_PARENT_BUDAPEST not found in userdata. Creating entry..."
				)
				userData.Extensions.progression.Locations[
					"LOCATION_PARENT_BUDAPEST"
				] = {
					Xp: 0,
					Level: 1,
					PreviouslySeenXp: 0
				}
				userData.Extensions.gamepersistentdata.PersistentBool[
					"__Full"
				]["Traditions_opp_Towels"] = false
				writeUserData(userId, version)
			}

			controller.masteryService.registerMasteryData(budapestMastery)
			controller.masteryService.rebuildDropIndexes("h3")
			defaultSuits["LOCATION_PARENT_BUDAPEST"] =
				"TOKEN_OUTFIT_TRADITIONS_HERO_STARTINGOUTFIT"

			log(LogLevel.INFO, "[Traditions of the Trade] Plugin active.")
		}
	)
}
