const { log, LogLevel } = require("@peacockproject/core/loggingInterop")

const budapestChallenges = [
	{
		Name: "UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_SIGNATUREKILL",
		Image: "images/challenges/categories/assassination/tile.jpg",
		Icon: "challenge_category_assassination",
		CategoryId: "assassination",
		Description: "UI_MENU_PAGE_CHALLENGE_CATEGORY_DESCRIPTION_SIGNATUREKILL",
		OrderIndex: 0,
		Challenges: [
			{
				Id: "e827c221-37b0-4e27-865b-d2e771a3a27c",
				Name: "UI_CHALLENGES_BUDAPEST_47_ASSASINATION_FIBER_NAME",
				ImageName: "images/challenges/profile_challenges/generic_location_47_fiberwire.jpg",
				Description: "UI_CHALLENGES_BUDAPEST_47_ASSASINATION_FIBER_DESC",
				Rewards: {
					MasteryXP: 1000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName: "UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_SIGNATUREKILL",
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
											$eq: ["$Value.IsTarget", true]
										},
										{
											$eq: ["$Value.KillItemCategory", "fiberwire"]
										}
									]
								},
								Transition: "Success"
							}
						}
					}
				},
				Tags: ["story", "easy", "assassination"]
			},
			{
				Id: "b64a36c7-0bf3-4b29-baf9-59a4c6305f4b",
				Name: "UI_CHALLENGES_BUDAPEST_47_ASSASINATION_DROWN_NAME",
				ImageName: "images/challenges/profile_challenges/generic_location_47_drown.jpg",
				Description: "UI_CHALLENGES_BUDAPEST_47_ASSASINATION_DROWN_DESC",
				Rewards: {
					MasteryXP: 1000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName: "UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_SIGNATUREKILL",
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
											$eq: ["$Value.IsTarget", true]
										},
										{
											$eq: ["$Value.KillMethodStrict", "accident_drown"]
										}
									]
								},
								Transition: "Success"
							}
						}
					}
				},
				Tags: ["story", "easy", "assassination"]
			},
			{
				Id: "1a875353-e0b0-4365-af03-5d26aab6d1bc",
				Name: "UI_CHALLENGES_BUDAPEST_47_MASTER_OF_TRADE_NAME",
				ImageName: "images/challenges/profile_challenges/generic_location_47_versatile.jpg",
				Description: "UI_CHALLENGES_BUDAPEST_47_MASTER_OF_TRADE_DESC",
				Rewards: {
					MasteryXP: 4000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName: "UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_SIGNATUREKILL",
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
									$pushunique: ["CompletedChallenges", "$Value.ChallengeId"]
								},
								{
									Condition: {
										$all: {
											"?": {
												$any: {
													"?": {
														$eq: ["$.#", "$.##"]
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
				Tags: ["story", "hard", "assassination"]
			},
			{
				Id: "7ca94dc8-4a75-4397-b726-df83e37eee0d",
				Name: "UI_CHALLENGES_BUDAPEST_47_ASSASINATION_HEADSHOT_NAME",
				ImageName: "images/challenges/profile_challenges/generic_location_47_headshot.jpg",
				Description: "UI_CHALLENGES_BUDAPEST_47_ASSASINATION_HEADSHOT_DESC",
				Rewards: {
					MasteryXP: 1000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName: "UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_SIGNATUREKILL",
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
											$eq: ["$Value.IsTarget", true]
										},
										{
											$eq: ["$Value.IsHeadshot", true]
										}
									]
								},
								Transition: "Success"
							}
						}
					}
				},
				Tags: ["story", "easy", "assassination"]
			},
			{
				Id: "719e1bf4-62f2-4cc1-a98f-daa4b4d26f77",
				Name: "UI_CHALLENGES_BUDAPEST_47_ASSASINATION_POISON_NAME",
				ImageName: "images/challenges/profile_challenges/generic_location_47_poison.jpg",
				Description: "UI_CHALLENGES_BUDAPEST_47_ASSASINATION_POISON_DESC",
				Rewards: {
					MasteryXP: 1000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName: "UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_SIGNATUREKILL",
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
											$eq: ["$Value.IsTarget", true]
										},
										{
											$eq: ["$Value.KillClass", "poison"]
										}
									]
								},
								Transition: "Success"
							}
						}
					}
				},
				Tags: ["story", "easy", "assassination"]
			},
			{
				Id: "6081dfa8-56c8-407b-8434-639e36a47d5f",
				Name: "UI_CHALLENGES_BUDAPEST_47_ASSASINATION_ACCIDENT_NAME",
				ImageName: "images/challenges/profile_challenges/generic_location_47_accident.jpg",
				Description: "UI_CHALLENGES_BUDAPEST_47_ASSASINATION_ACCIDENT_DESC",
				Rewards: {
					MasteryXP: 1000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName: "UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_SIGNATUREKILL",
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
											$eq: ["$Value.IsTarget", true]
										},
										{
											$eq: ["$Value.Accident", true]
										}
									]
								},
								Transition: "Success"
							}
						}
					}
				},
				Tags: ["story", "easy", "assassination"]
			}
		]
	},
	{
		Name: "UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_PROFESSIONAL",
		Image: "images/challenges/categories/targets/tile.jpg",
		Icon: "challenge_category_targets",
		CategoryId: "targets",
		Description: "UI_MENU_PAGE_CHALLENGE_CATEGORY_DESCRIPTION_PROFESSIONAL",
		OrderIndex: 3,
		Challenges: [
			{
				Id: "9c9ad720-5cc7-47bd-8170-ebb03156fce4",
				Name: "UI_CHALLENGES_TRADITIONS_FRANTZ_FUCHS_NAME",
				ImageName: "images/challenges/traditions/traditions_frantz.jpg",
				Description: "UI_CHALLENGES_TRADITIONS_FRANTZ_FUCHS_DESC",
				Rewards: {
					MasteryXP: 4000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName: "UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_PROFESSIONAL",
				Icon: "challenge_category_targets",
				LocationId: "LOCATION_PARENT_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "contract",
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
									$eq: ["$Value.RepositoryId", "7a43073b-f3cc-42d6-92b7-ad6e1a46ccea"]
								},
								Transition: "Success"
							}
						}
					}
				},
				Tags: ["story", "hard", "targets"],
				InclusionData: {
					ContractIds: ["8ca492f0-f5c0-4d8f-8f3d-414604464428", "124b6964-b3bb-4457-b085-08f9a7dc7fb7"]
				}
			},
			{
				Id: "04e0eb8f-7b51-4db6-ad3b-406030161b90",
				Name: "UI_CHALLENGES_TRADITIONS_FRITZ_FUCHS_NAME",
				ImageName: "images/challenges/traditions/traditions_fritz.jpg",
				Description: "UI_CHALLENGES_TRADITIONS_FRITZ_FUCHS_DESC",
				Rewards: {
					MasteryXP: 4000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName: "UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_PROFESSIONAL",
				Icon: "challenge_category_targets",
				LocationId: "LOCATION_PARENT_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "contract",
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
									$eq: ["$Value.RepositoryId", "4678f98b-8bb9-483c-882d-338349a94123"]
								},
								Transition: "Success"
							}
						}
					}
				},
				Tags: ["story", "hard", "targets"],
				InclusionData: {
					ContractIds: ["8ca492f0-f5c0-4d8f-8f3d-414604464428", "124b6964-b3bb-4457-b085-08f9a7dc7fb7"]
				}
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
				Id: "56d6e846-6015-4610-8fad-867b5c49a0e5",
				Name: "UI_CHALLENGES_TRADITIONS_47_SILENT_ASSASSIN_NAME",
				ImageName: "images/challenges/profile_challenges/classics_normal_47_silent_assassin.jpg",
				Description: "UI_CHALLENGES_TRADITIONS_47_SILENT_ASSASSIN_DESC",
				Rewards: {
					MasteryXP: 4000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName: "UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_CLASSIC",
				Icon: "profile",
				LocationId: "LOCATION_PARENT_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "contract",
				DifficultyLevels: [],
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
											$eq: [true, "$.RecordingDestroyed"]
										},
										{
											$all: {
												in: "$.Witnesses",
												"?": {
													$any: {
														in: "$.KilledTargets",
														"?": {
															$eq: ["$.#", "$.##"]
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
								$set: ["LastAccidentTime", "$Timestamp"]
							},
							Witnesses: {
								Condition: {
									$any: {
										in: "$Value",
										"?": {
											$pushunique: ["Witnesses", "$.#"]
										}
									}
								}
							},
							Spotted: {
								Condition: {
									$any: {
										in: "$Value",
										"?": {
											$pushunique: ["Witnesses", "$.#"]
										}
									}
								}
							},
							Kill: [
								{
									Condition: {
										$and: [
											{
												$eq: ["$Value.IsTarget", false]
											},
											{
												$not: {
													$eq: ["$Value.KillContext", 1]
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
												$eq: ["$Value.IsTarget", false]
											},
											{
												$eq: ["$Value.KillContext", 1]
											}
										]
									},
									Actions: {
										$pushunique: ["KilledTargets", "$Value.RepositoryId"]
									}
								},
								{
									Condition: {
										$eq: ["$Value.IsTarget", true]
									},
									Actions: {
										$pushunique: ["KilledTargets", "$Value.RepositoryId"]
									}
								}
							],
							CrowdNPC_Died: {
								Transition: "Failure"
							},
							MurderedBodySeen: [
								{
									Condition: {
										$eq: ["$Value.IsWitnessTarget", true]
									},
									Actions: {
										$pushunique: ["Witnesses", "$Value.Witness"]
									}
								},
								{
									Condition: {
										$and: [
											{
												$eq: ["$Value.IsWitnessTarget", false]
											},
											{
												$not: {
													$eq: ["$.LastAccidentTime", "$Timestamp"]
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
										$set: ["RecordingDestroyed", false]
									},
									Condition: {
										$eq: ["$Value.event", "spotted"]
									}
								},
								{
									Actions: {
										$set: ["RecordingDestroyed", true]
									},
									Condition: {
										$or: [
											{
												$eq: ["$Value.event", "erased"]
											},
											{
												$eq: ["$Value.event", "destroyed"]
											}
										]
									}
								}
							]
						}
					}
				},
				Tags: ["story", "hard", "classic"],
				InclusionData: {
					ContractIds: ["024b6964-a3bb-4457-b085-08f9a7dc7fb7"]
				}
			},
			{
				Id: "c68c3066-80f0-45dc-b626-06c232e05b6e",
				Name: "UI_CHALLENGES_TRADITIONS_47_SUIT_ONLY_NAME",
				ImageName: "images/challenges/profile_challenges/classics_normal_47_suit_only.jpg",
				Description: "UI_CHALLENGES_TRADITIONS_47_SUIT_ONLY_DESC",
				Rewards: {
					MasteryXP: 4000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName: "UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_CLASSIC",
				Icon: "profile",
				LocationId: "LOCATION_PARENT_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "contract",
				DifficultyLevels: [],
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
										$eq: ["$Value.IsHitmanSuit", false]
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
				Tags: ["story", "hard", "classic"],
				InclusionData: {
					ContractIds: ["024b6964-a3bb-4457-b085-08f9a7dc7fb7"]
				}
			},
			{
				Id: "9342be01-fdb2-45dd-89e7-691fa2d65e99",
				Name: "UI_CHALLENGES_TRADITIONS_47_SA_SUIT_NAME",
				ImageName: "images/challenges/profile_challenges/classics_normal_47_sa_suit.jpg",
				Description: "UI_CHALLENGES_TRADITIONS_47_SA_SUIT_DESC",
				Rewards: {
					MasteryXP: 4000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName: "UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_CLASSIC",
				Icon: "profile",
				LocationId: "LOCATION_PARENT_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "contract",
				DifficultyLevels: [],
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
											$eq: [true, "$.RecordingDestroyed"]
										},
										{
											$all: {
												in: "$.Witnesses",
												"?": {
													$any: {
														in: "$.Targets",
														"?": {
															$eq: ["$.#", "$.##"]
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
								$set: ["LastAccidentTime", "$Timestamp"]
							},
							Witnesses: {
								Condition: {
									$any: {
										in: "$Value",
										"?": {
											$pushunique: ["Witnesses", "$.#"]
										}
									}
								}
							},
							Spotted: {
								Condition: {
									$any: {
										in: "$Value",
										"?": {
											$pushunique: ["Witnesses", "$.#"]
										}
									}
								}
							},
							ContractStart: [
								{
									Condition: {
										$eq: ["$Value.IsHitmanSuit", false]
									},
									Transition: "Failure"
								}
							],
							Kill: [
								{
									Condition: {
										$and: [
											{
												$eq: ["$Value.IsTarget", false]
											},
											{
												$not: {
													$eq: ["$Value.KillContext", 1]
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
												$eq: ["$Value.IsTarget", false]
											},
											{
												$eq: ["$Value.KillContext", 1]
											}
										]
									},
									Actions: {
										$pushunique: ["Targets", "$Value.RepositoryId"]
									}
								},
								{
									Condition: {
										$eq: ["$Value.IsTarget", true]
									},
									Actions: {
										$pushunique: ["Targets", "$Value.RepositoryId"]
									}
								}
							],
							CrowdNPC_Died: {
								Transition: "Failure"
							},
							MurderedBodySeen: [
								{
									Condition: {
										$eq: ["$Value.IsWitnessTarget", true]
									},
									Actions: {
										$pushunique: ["Witnesses", "$Value.Witness"]
									}
								},
								{
									Condition: {
										$and: [
											{
												$eq: ["$Value.IsWitnessTarget", false]
											},
											{
												$not: {
													$eq: ["$.LastAccidentTime", "$Timestamp"]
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
										$set: ["RecordingDestroyed", false]
									},
									Condition: {
										$eq: ["$Value.event", "spotted"]
									}
								},
								{
									Actions: {
										$set: ["RecordingDestroyed", true]
									},
									Condition: {
										$or: [
											{
												$eq: ["$Value.event", "erased"]
											},
											{
												$eq: ["$Value.event", "destroyed"]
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
				Tags: ["classic", "hard", "suitonly"],
				InclusionData: {
					ContractIds: ["024b6964-a3bb-4457-b085-08f9a7dc7fb7"]
				}
			},
			{
				Id: "a716e89c-5d12-471a-a6cd-3987c5b3d1c9",
				Name: "UI_CHALLENGES_TRADITIONS_47_SNIPER_ASSASSIN_NAME",
				ImageName: "images/challenges/profile_challenges/classics_normal_47_sniper_assassin.jpg",
				Description: "UI_CHALLENGES_TRADITIONS_47_SNIPER_ASSASSIN_DESC",
				Rewards: {
					MasteryXP: 4000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName: "UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_CLASSIC",
				Icon: "profile",
				LocationId: "LOCATION_PARENT_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "contract",
				DifficultyLevels: [],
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
											$eq: [true, "$.RecordingDestroyed"]
										},
										{
											$all: {
												in: "$.Witnesses",
												"?": {
													$any: {
														in: "$.Targets",
														"?": {
															$eq: ["$.#", "$.##"]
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
											$pushunique: ["Witnesses", "$.#"]
										}
									}
								}
							},
							Spotted: {
								Condition: {
									$any: {
										in: "$Value",
										"?": {
											$pushunique: ["Witnesses", "$.#"]
										}
									}
								}
							},
							SniperKillSierraCar: {
								$set: ["SniperKillSierraCar", true]
							},
							Kill: [
								{
									Condition: {
										$or: [
											{
												$and: [
													{
														$not: {
															$contains: ["$Value.KillItemCategory", "sniperrifle"]
														}
													},
													{
														$eq: ["$Value.IsTarget", true]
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
																		$eq: ["$.SniperKillSierraCar", false]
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
														$eq: ["$Value.IsTarget", false]
													},
													{
														$not: {
															$eq: ["$Value.KillContext", 1]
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
												$eq: ["$Value.IsTarget", false]
											},
											{
												$eq: ["$Value.KillContext", 1]
											}
										]
									},
									Actions: {
										$pushunique: ["Targets", "$Value.RepositoryId"]
									}
								},
								{
									Condition: {
										$eq: ["$Value.IsTarget", true]
									},
									Actions: {
										$pushunique: ["Targets", "$Value.RepositoryId"]
									}
								}
							],
							CrowdNPC_Died: {
								Transition: "Failure"
							},
							SecuritySystemRecorder: [
								{
									Actions: {
										$set: ["RecordingDestroyed", false]
									},
									Condition: {
										$eq: ["$Value.event", "spotted"]
									}
								},
								{
									Actions: {
										$set: ["RecordingDestroyed", true]
									},
									Condition: {
										$or: [
											{
												$eq: ["$Value.event", "erased"]
											},
											{
												$eq: ["$Value.event", "destroyed"]
											}
										]
									}
								}
							]
						}
					}
				},
				Tags: ["story", "hard", "classic"],
				InclusionData: {
					ContractIds: ["024b6964-a3bb-4457-b085-08f9a7dc7fb7"]
				}
			},
			{
				Id: "69032b79-a27f-43f7-ab5a-5db2f622c060",
				Name: "UI_CHALLENGES_TRADITIONS_47_SILENT_ASSASSIN_SUIT_DIFFICULTY_EASY_NAME",
				ImageName: "images/challenges/profile_challenges/classics_normal_47_sa_suit.jpg",
				Description: "UI_CHALLENGES_TRADITIONS_47_SILENT_ASSASSIN_SUIT_DIFFICULTY_EASY_DESC",
				Rewards: {
					MasteryXP: 4000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName: "UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_CLASSIC",
				Icon: "profile",
				LocationId: "LOCATION_PARENT_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "contract",
				DifficultyLevels: ["easy"],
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
											$eq: [true, "$.RecordingDestroyed"]
										},
										{
											$all: {
												in: "$.Witnesses",
												"?": {
													$any: {
														in: "$.Targets",
														"?": {
															$eq: ["$.#", "$.##"]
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
								$set: ["LastAccidentTime", "$Timestamp"]
							},
							Witnesses: {
								Condition: {
									$any: {
										in: "$Value",
										"?": {
											$pushunique: ["Witnesses", "$.#"]
										}
									}
								}
							},
							Spotted: {
								Condition: {
									$any: {
										in: "$Value",
										"?": {
											$pushunique: ["Witnesses", "$.#"]
										}
									}
								}
							},
							ContractStart: [
								{
									Condition: {
										$eq: ["$Value.IsHitmanSuit", false]
									},
									Transition: "Failure"
								}
							],
							Kill: [
								{
									Condition: {
										$and: [
											{
												$eq: ["$Value.IsTarget", false]
											},
											{
												$not: {
													$eq: ["$Value.KillContext", 1]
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
												$eq: ["$Value.IsTarget", false]
											},
											{
												$eq: ["$Value.KillContext", 1]
											}
										]
									},
									Actions: {
										$pushunique: ["Targets", "$Value.RepositoryId"]
									}
								},
								{
									Condition: {
										$eq: ["$Value.IsTarget", true]
									},
									Actions: {
										$pushunique: ["Targets", "$Value.RepositoryId"]
									}
								}
							],
							CrowdNPC_Died: {
								Transition: "Failure"
							},
							MurderedBodySeen: [
								{
									Condition: {
										$eq: ["$Value.IsWitnessTarget", true]
									},
									Actions: {
										$pushunique: ["Witnesses", "$Value.Witness"]
									}
								},
								{
									Condition: {
										$and: [
											{
												$eq: ["$Value.IsWitnessTarget", false]
											},
											{
												$not: {
													$eq: ["$.LastAccidentTime", "$Timestamp"]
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
										$set: ["RecordingDestroyed", false]
									},
									Condition: {
										$eq: ["$Value.event", "spotted"]
									}
								},
								{
									Actions: {
										$set: ["RecordingDestroyed", true]
									},
									Condition: {
										$or: [
											{
												$eq: ["$Value.event", "erased"]
											},
											{
												$eq: ["$Value.event", "destroyed"]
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
				Tags: ["hard", "classic", "suitonly", "difficulty_easy"],
				InclusionData: {
					ContractIds: ["8ca492f0-f5c0-4d8f-8f3d-414604464428", "124b6964-b3bb-4457-b085-08f9a7dc7fb7"]
				}
			},
			{
				Id: "99cb02bd-7dbb-48ca-b49a-42499c4519ed",
				Name: "UI_CHALLENGES_TRADITIONS_47_SUIT_ONLY_DIFFICULTY_EASY_NAME",
				ImageName: "images/challenges/profile_challenges/classics_normal_47_suit_only.jpg",
				Description: "UI_CHALLENGES_TRADITIONS_47_SUIT_ONLY_DIFFICULTY_EASY_DESC",
				Rewards: {
					MasteryXP: 4000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName: "UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_CLASSIC",
				Icon: "profile",
				LocationId: "LOCATION_PARENT_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "contract",
				DifficultyLevels: ["easy"],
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
										$eq: ["$Value.IsHitmanSuit", false]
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
				Tags: ["story", "hard", "classic", "difficulty_easy"],
				InclusionData: {
					ContractIds: ["8ca492f0-f5c0-4d8f-8f3d-414604464428", "124b6964-b3bb-4457-b085-08f9a7dc7fb7"]
				}
			},
			{
				Id: "19009f73-d4be-408d-9920-92cedfd8d4d6",
				Name: "UI_CHALLENGES_TRADITIONS_47_SILENT_ASSASSIN_DIFFICULTY_EASY_NAME",
				ImageName: "images/challenges/profile_challenges/classics_normal_47_silent_assassin.jpg",
				Description: "UI_CHALLENGES_TRADITIONS_47_SILENT_ASSASSIN_DIFFICULTY_EASY_DESC",
				Rewards: {
					MasteryXP: 4000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName: "UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_CLASSIC",
				Icon: "profile",
				LocationId: "LOCATION_PARENT_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "contract",
				DifficultyLevels: ["easy"],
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
											$eq: [true, "$.RecordingDestroyed"]
										},
										{
											$all: {
												in: "$.Witnesses",
												"?": {
													$any: {
														in: "$.KilledTargets",
														"?": {
															$eq: ["$.#", "$.##"]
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
								$set: ["LastAccidentTime", "$Timestamp"]
							},
							Witnesses: {
								Condition: {
									$any: {
										in: "$Value",
										"?": {
											$pushunique: ["Witnesses", "$.#"]
										}
									}
								}
							},
							Spotted: {
								Condition: {
									$any: {
										in: "$Value",
										"?": {
											$pushunique: ["Witnesses", "$.#"]
										}
									}
								}
							},
							Kill: [
								{
									Condition: {
										$and: [
											{
												$eq: ["$Value.IsTarget", false]
											},
											{
												$not: {
													$eq: ["$Value.KillContext", 1]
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
												$eq: ["$Value.IsTarget", false]
											},
											{
												$eq: ["$Value.KillContext", 1]
											}
										]
									},
									Actions: {
										$pushunique: ["KilledTargets", "$Value.RepositoryId"]
									}
								},
								{
									Condition: {
										$eq: ["$Value.IsTarget", true]
									},
									Actions: {
										$pushunique: ["KilledTargets", "$Value.RepositoryId"]
									}
								}
							],
							CrowdNPC_Died: {
								Transition: "Failure"
							},
							MurderedBodySeen: [
								{
									Condition: {
										$eq: ["$Value.IsWitnessTarget", true]
									},
									Actions: {
										$pushunique: ["Witnesses", "$Value.Witness"]
									}
								},
								{
									Condition: {
										$and: [
											{
												$eq: ["$Value.IsWitnessTarget", false]
											},
											{
												$not: {
													$eq: ["$.LastAccidentTime", "$Timestamp"]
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
										$set: ["RecordingDestroyed", false]
									},
									Condition: {
										$eq: ["$Value.event", "spotted"]
									}
								},
								{
									Actions: {
										$set: ["RecordingDestroyed", true]
									},
									Condition: {
										$or: [
											{
												$eq: ["$Value.event", "erased"]
											},
											{
												$eq: ["$Value.event", "destroyed"]
											}
										]
									}
								}
							]
						}
					}
				},
				Tags: ["story", "hard", "classic", "difficulty_easy"],
				InclusionData: {
					ContractIds: ["8ca492f0-f5c0-4d8f-8f3d-414604464428", "124b6964-b3bb-4457-b085-08f9a7dc7fb7"]
				}
			},
			{
				Id: "5f6a87c0-4c46-495d-8c26-aa185ea459b5",
				Name: "UI_CHALLENGES_TRADITIONS_BIG5_EASY_NAME",
				ImageName: "Images/Challenges/profile_challenges/classics_location_normal.jpg",
				Description: "UI_CHALLENGES_TRADITIONS_BIG5_EASY_DESC",
				Rewards: {
					MasteryXP: 4000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName: "UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_CLASSIC",
				Icon: "profile",
				LocationId: "LOCATION_PARENT_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "contract",
				DifficultyLevels: ["easy"],
				OrderIndex: 10000,
				XpModifier: {},
				RuntimeType: "Hit",
				Definition: {
					Constants: {
						RequiredChallenges: [
							"6d0be9e5-1a8b-49b9-a433-ed9ac733ccf9",
							"c423d9c6-65bb-4efc-8dcc-99ae1f849615",
							"5f801945-7315-470d-a602-f7891030fb63",
							"a4eefaf7-b885-4f0f-a947-8eb1ae865cd9"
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
									$pushunique: ["CompletedChallenges", "$Value.ChallengeId"]
								},
								{
									Condition: {
										$all: {
											"?": {
												$any: {
													"?": {
														$eq: ["$.#", "$.##"]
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
				Tags: ["story", "hard", "difficulty_easy", "classic"],
				InclusionData: {
					ContractIds: ["8ca492f0-f5c0-4d8f-8f3d-414604464428", "124b6964-b3bb-4457-b085-08f9a7dc7fb7"]
				}
			},
			{
				Id: "144aa400-b022-4849-96e4-1e90da0d255a",
				Name: "UI_CHALLENGES_TRADITIONS_47_SNIPER_ASSASSIN_DIFFICULTY_EASY_NAME",
				ImageName: "images/challenges/profile_challenges/classics_normal_47_sniper_assassin.jpg",
				Description: "UI_CHALLENGES_TRADITIONS_47_SNIPER_ASSASSIN_DIFFICULTY_EASY_DESC",
				Rewards: {
					MasteryXP: 4000
				},
				Drops: [],
				IsPlayable: true,
				IsLocked: false,
				HideProgression: false,
				CategoryName: "UI_MENU_PAGE_PROFILE_CHALLENGES_CATEGORY_CLASSIC",
				Icon: "profile",
				LocationId: "LOCATION_PARENT_BUDAPEST",
				ParentLocationId: "LOCATION_PARENT_BUDAPEST",
				Type: "contract",
				DifficultyLevels: ["easy"],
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
											$eq: [true, "$.RecordingDestroyed"]
										},
										{
											$all: {
												in: "$.Witnesses",
												"?": {
													$any: {
														in: "$.Targets",
														"?": {
															$eq: ["$.#", "$.##"]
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
											$pushunique: ["Witnesses", "$.#"]
										}
									}
								}
							},
							Spotted: {
								Condition: {
									$any: {
										in: "$Value",
										"?": {
											$pushunique: ["Witnesses", "$.#"]
										}
									}
								}
							},
							SniperKillSierraCar: {
								$set: ["SniperKillSierraCar", true]
							},
							Kill: [
								{
									Condition: {
										$or: [
											{
												$and: [
													{
														$not: {
															$contains: ["$Value.KillItemCategory", "sniperrifle"]
														}
													},
													{
														$eq: ["$Value.IsTarget", true]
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
																		$eq: ["$.SniperKillSierraCar", false]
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
														$eq: ["$Value.IsTarget", false]
													},
													{
														$not: {
															$eq: ["$Value.KillContext", 1]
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
												$eq: ["$Value.IsTarget", false]
											},
											{
												$eq: ["$Value.KillContext", 1]
											}
										]
									},
									Actions: {
										$pushunique: ["Targets", "$Value.RepositoryId"]
									}
								},
								{
									Condition: {
										$eq: ["$Value.IsTarget", true]
									},
									Actions: {
										$pushunique: ["Targets", "$Value.RepositoryId"]
									}
								}
							],
							CrowdNPC_Died: {
								Transition: "Failure"
							},
							SecuritySystemRecorder: [
								{
									Actions: {
										$set: ["RecordingDestroyed", false]
									},
									Condition: {
										$eq: ["$Value.event", "spotted"]
									}
								},
								{
									Actions: {
										$set: ["RecordingDestroyed", true]
									},
									Condition: {
										$or: [
											{
												$eq: ["$Value.event", "erased"]
											},
											{
												$eq: ["$Value.event", "destroyed"]
											}
										]
									}
								}
							]
						}
					}
				},
				Tags: ["hard", "classic", "sniper", "difficulty_easy"],
				InclusionData: {
					ContractIds: ["8ca492f0-f5c0-4d8f-8f3d-414604464428", "124b6964-b3bb-4457-b085-08f9a7dc7fb7"]
				}
			}
		]
	}
]

module.exports = function TraditionsOfTheTrade(controller) {
	if (!controller.smf.modIsInstalled("Kercyx.Tradition")) {
		log(LogLevel.ERROR, "[Taditions of the Trade] Mod currently not deployed, please deploy it in SMF")
		return
	}

	controller.missionsInLocations["LOCATION_BUDAPEST"] = ["124b6964-b3bb-4457-b085-08f9a7dc7fb7"]

	controller.configManager.configs.LocationsData["parents"]["LOCATION_PARENT_BUDAPEST"] = {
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

	controller.configManager.configs["Entrances"][
		"assembly:/_pro/scenes/missions/bangkok/scene_traditions_contracts.entity"
	] = ["f1a49231-137a-4f18-8b77-989e041f7142"]

	for (const group of budapestChallenges) {
		controller.challengeService.registerGroup(group, "LOCATION_PARENT_BUDAPEST", "h3")

		controller.challengeService.registerChallengeList(
			group.Challenges,
			group.CategoryId,
			"LOCATION_PARENT_BUDAPEST",
			"h3"
		)
	}

	log(LogLevel.INFO, "[Traditions of the Trade] Plugin active.")
}
