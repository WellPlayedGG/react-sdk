export default {
    "scalars": [
        1,
        4,
        10,
        11,
        17,
        19,
        20,
        21,
        31,
        33,
        35,
        36,
        38,
        40,
        46,
        49,
        53,
        59,
        61,
        62,
        63,
        76,
        79,
        80,
        81,
        83,
        85,
        90,
        93,
        96,
        101,
        112,
        115,
        120,
        122,
        131,
        132,
        133,
        134,
        139,
        140,
        145,
        148,
        152,
        155,
        157,
        161,
        165,
        166,
        173,
        178,
        191,
        199,
        201,
        203,
        204,
        209,
        211,
        214,
        227,
        229,
        242,
        243,
        253,
        258,
        266,
        270,
        274,
        276,
        280,
        282,
        286,
        288,
        290,
        292,
        293,
        295,
        301,
        303,
        306,
        309,
        312,
        314,
        316,
        319,
        322,
        324,
        325,
        328,
        331,
        336,
        338,
        342,
        344,
        346,
        347,
        348,
        367,
        369,
        384,
        391,
        396,
        398,
        399,
        400,
        408,
        409,
        410,
        421,
        422,
        436,
        439,
        440,
        458,
        459,
        460,
        464,
        488,
        501,
        503,
        546,
        553,
        554,
        555,
        566,
        569,
        570,
        593,
        594,
        597,
        658,
        659,
        708
    ],
    "types": {
        "JournalPayload": {
            "_typename": [
                1
            ],
            "on_AppFunctionExecutedPayload": [
                103
            ],
            "on_AppFunctionLogPayload": [
                104
            ],
            "on_AppFunctionDeadLetterPayload": [
                105
            ],
            "on_AppAuditPayload": [
                106
            ],
            "on_AppConfigUpdatedPayload": [
                108
            ],
            "on_AppInstallationPinnedPayload": [
                109
            ],
            "on_AppQuotaWarningPayload": [
                110
            ],
            "on_RuleEngineAdvancementRuleFiredPayload": [
                198
            ],
            "on_RuleEngineCrossStepTransferredPayload": [
                200
            ],
            "on_RuleEngineEffectAdvancePayload": [
                202
            ],
            "on_RuleEngineEffectCreateGroupPayload": [
                205
            ],
            "on_RuleEngineEffectEliminatePayload": [
                206
            ],
            "on_RuleEngineEffectEmitSeedingPinPayload": [
                207
            ],
            "on_RuleEngineEffectEndStepPayload": [
                208
            ],
            "on_RuleEngineEffectSetMetadataPayload": [
                210
            ],
            "on_RuleEngineGenerationScriptRanPayload": [
                212
            ],
            "on_RuleEngineManualOverridePayload": [
                213
            ],
            "on_LeaderboardFeedReconcileFailedPayload": [
                215
            ],
            "on_TournamentOpenPoolMatchCorrectedPayload": [
                217
            ],
            "on_TournamentOpenPoolMatchCancelledPayload": [
                218
            ],
            "on_TournamentOpenPoolClosedPayload": [
                219
            ],
            "on_TournamentOpenPoolReopenedPayload": [
                220
            ],
            "on_WebhookDeliveryFailedPayload": [
                245
            ],
            "on_TournamentsStepResetPayload": [
                249
            ],
            "on_TournamentsStepGeneratedPayload": [
                250
            ],
            "__typename": [
                1
            ]
        },
        "String": {},
        "JournalActorContextPayload": {
            "_typename": [
                1
            ],
            "on_AdminActorContext": [
                443
            ],
            "on_PlayerActorContext": [
                444
            ],
            "on_SystemActorContext": [
                445
            ],
            "on_MarketplaceModuleActorContext": [
                446
            ],
            "on_ApiClientActorContext": [
                447
            ],
            "on_WebhookCallbackActorContext": [
                448
            ],
            "on_SimulationActorContext": [
                449
            ],
            "__typename": [
                1
            ]
        },
        "KeyMapping": {
            "path": [
                1
            ],
            "mappedTo": [
                1
            ],
            "private": [
                4
            ],
            "__typename": [
                1
            ]
        },
        "Boolean": {},
        "MappingConfiguration": {
            "mappings": [
                3
            ],
            "__typename": [
                1
            ]
        },
        "Header": {
            "name": [
                1
            ],
            "value": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "DataRetrievalConfig": {
            "url": [
                1
            ],
            "headers": [
                6
            ],
            "mappingConfiguration": [
                5
            ],
            "__typename": [
                1
            ]
        },
        "ResponsePageInfo": {
            "hasNextPage": [
                4
            ],
            "hasPreviousPage": [
                4
            ],
            "startCursor": [
                1
            ],
            "endCursor": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "OrganizationGroup": {
            "id": [
                546
            ],
            "name": [
                1
            ],
            "permissions": [
                13
            ],
            "organizationId": [
                546
            ],
            "type": [
                10
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "__typename": [
                1
            ]
        },
        "OrganizationGroupType": {},
        "DateTime": {},
        "Permission": {
            "id": [
                1
            ],
            "description": [
                1
            ],
            "resources": [
                1
            ],
            "availableVariables": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "GroupPermission": {
            "id": [
                1
            ],
            "resources": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "Permissions": {
            "organizationPermissions": [
                12
            ],
            "__typename": [
                1
            ]
        },
        "OrganizationGroups": {
            "edges": [
                16
            ],
            "nodes": [
                9
            ],
            "pageInfo": [
                8
            ],
            "totalCount": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "OrganizationGroupEdge": {
            "cursor": [
                1
            ],
            "node": [
                9
            ],
            "__typename": [
                1
            ]
        },
        "Float": {},
        "Property": {
            "property": [
                1
            ],
            "name": [
                1
            ],
            "type": [
                19
            ],
            "required": [
                4
            ],
            "order": [
                17
            ],
            "unique": [
                4
            ],
            "public": [
                4
            ],
            "visibility": [
                20
            ],
            "editability": [
                21
            ],
            "__typename": [
                1
            ]
        },
        "PropertyType": {},
        "PropertyVisibility": {},
        "ProperyEditability": {},
        "PropertyConfigWithValue": {
            "property": [
                1
            ],
            "name": [
                1
            ],
            "type": [
                19
            ],
            "required": [
                4
            ],
            "order": [
                17
            ],
            "unique": [
                4
            ],
            "public": [
                4
            ],
            "visibility": [
                20
            ],
            "editability": [
                21
            ],
            "value": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "PropertyValue": {
            "property": [
                1
            ],
            "value": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "MatchVariable": {
            "formulaName": [
                1
            ],
            "displayName": [
                1
            ],
            "displayIcon": [
                1
            ],
            "defaultValue": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "MatchConfiguration": {
            "variables": [
                24
            ],
            "scoreFormula": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "GameConfiguration": {
            "wonMatchCountToWinGame": [
                17
            ],
            "useMatchScoresAsGameScore": [
                4
            ],
            "teamsCount": [
                17
            ],
            "matchConfiguration": [
                25
            ],
            "__typename": [
                1
            ]
        },
        "Variable": {
            "name": [
                1
            ],
            "defaultValue": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "RoundConfiguration": {
            "game": [
                26
            ],
            "order": [
                17
            ],
            "name": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "GroupConfiguration": {
            "rounds": [
                28
            ],
            "name": [
                1
            ],
            "description": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "StepConfiguration": {
            "type": [
                31
            ],
            "groups": [
                29
            ],
            "__typename": [
                1
            ]
        },
        "ConfigurationType": {},
        "NumericCondition": {
            "conditionType": [
                33
            ],
            "value": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "NumberConditionType": {},
        "TeamNumericCondition": {
            "aggregationType": [
                35
            ],
            "propertySource": [
                36
            ],
            "propertySourceId": [
                546
            ],
            "conditionType": [
                33
            ],
            "value": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "AggregationType": {},
        "PlayerConditionDataSource": {},
        "StringCondition": {
            "conditionType": [
                38
            ],
            "value": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "StringConditionType": {},
        "Condition": {
            "property": [
                1
            ],
            "numericCondition": [
                32
            ],
            "stringCondition": [
                37
            ],
            "propertyCondition": [
                40
            ],
            "__typename": [
                1
            ]
        },
        "PropertyCondition": {},
        "PlayerField": {
            "propertySource": [
                36
            ],
            "propertySourceId": [
                546
            ],
            "property": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "PlayerCondition": {
            "propertySource": [
                36
            ],
            "propertySourceId": [
                546
            ],
            "condition": [
                39
            ],
            "errorMessage": [
                1
            ],
            "ruleDescription": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "TeamCondition": {
            "property": [
                1
            ],
            "stringCondition": [
                37
            ],
            "numericCondition": [
                34
            ],
            "propertyCondition": [
                40
            ],
            "errorMessage": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "RegistrationConditions": {
            "teamConditions": [
                43
            ],
            "memberConditions": [
                42
            ],
            "__typename": [
                1
            ]
        },
        "TournamentConfiguration": {
            "type": [
                31
            ],
            "teamMinSize": [
                17
            ],
            "teamMaxSize": [
                17
            ],
            "teamsCount": [
                17
            ],
            "teamStatusAfterRegistration": [
                46
            ],
            "registrationConditions": [
                44
            ],
            "customFields": [
                18
            ],
            "__typename": [
                1
            ]
        },
        "TeamStatusAfterRegistration": {},
        "EmailTemplateConfigurationAvailableVariables": {
            "name": [
                1
            ],
            "description": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "EmailTemplateConfiguration": {
            "triggerEvent": [
                49
            ],
            "name": [
                1
            ],
            "description": [
                1
            ],
            "availableVariables": [
                47
            ],
            "__typename": [
                1
            ]
        },
        "EmailTriggerEvents": {},
        "EmailConfiguration": {
            "host": [
                1
            ],
            "port": [
                17
            ],
            "username": [
                1
            ],
            "password": [
                1
            ],
            "from": [
                1
            ],
            "fromName": [
                1
            ],
            "replyTo": [
                1
            ],
            "replyToName": [
                1
            ],
            "secure": [
                4
            ],
            "emailField": [
                41
            ],
            "__typename": [
                1
            ]
        },
        "WebhookEventConfigurationProperties": {
            "name": [
                1
            ],
            "description": [
                1
            ],
            "array": [
                4
            ],
            "optional": [
                4
            ],
            "example": [
                1
            ],
            "type": [
                1
            ],
            "properties": [
                51
            ],
            "__typename": [
                1
            ]
        },
        "WebhookEventConfiguration": {
            "type": [
                53
            ],
            "description": [
                1
            ],
            "payload": [
                51
            ],
            "answerPayload": [
                51
            ],
            "__typename": [
                1
            ]
        },
        "WebhookEventType": {},
        "OrganizationMember": {
            "id": [
                546
            ],
            "organizationId": [
                546
            ],
            "groupId": [
                546
            ],
            "memberId": [
                546
            ],
            "permissions": [
                13
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "account": [
                75
            ],
            "group": [
                9
            ],
            "__typename": [
                1
            ]
        },
        "OrganizationMembers": {
            "edges": [
                56
            ],
            "nodes": [
                54
            ],
            "pageInfo": [
                8
            ],
            "totalCount": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "OrganizationMemberEdge": {
            "cursor": [
                1
            ],
            "node": [
                54
            ],
            "__typename": [
                1
            ]
        },
        "Tournament": {
            "id": [
                546
            ],
            "title": [
                1
            ],
            "description": [
                1
            ],
            "startAt": [
                11
            ],
            "endAt": [
                11
            ],
            "startRegistrationsAt": [
                11
            ],
            "endRegistrationsAt": [
                11
            ],
            "organizationId": [
                546
            ],
            "configuration": [
                45
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "createdById": [
                546
            ],
            "tournamentSeriesId": [
                546
            ],
            "visibleAt": [
                11
            ],
            "registrationSeriesId": [
                546
            ],
            "teams": [
                262,
                {
                    "page": [
                        58,
                        "PageInfo!"
                    ],
                    "status": [
                        59
                    ]
                }
            ],
            "steps": [
                265
            ],
            "createdBy": [
                75
            ],
            "myTeam": [
                261
            ],
            "teamScores": [
                264
            ],
            "__typename": [
                1
            ]
        },
        "PageInfo": {
            "first": [
                17
            ],
            "after": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "TournamentTeamStatus": {},
        "Limit": {
            "id": [
                1
            ],
            "default": [
                17
            ],
            "description": [
                1
            ],
            "name": [
                1
            ],
            "type": [
                61
            ],
            "bucketDuration": [
                62
            ],
            "scope": [
                63
            ],
            "max": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "OrganizationLimitType": {},
        "BucketDuration": {},
        "LimitScope": {},
        "Limits": {
            "limits": [
                60
            ],
            "__typename": [
                1
            ]
        },
        "OrganizationLimit": {
            "id": [
                1
            ],
            "max": [
                17
            ],
            "current": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "OrganizationLimits": {
            "limits": [
                65
            ],
            "__typename": [
                1
            ]
        },
        "OrganizationConfiguration": {
            "customFields": [
                18
            ],
            "__typename": [
                1
            ]
        },
        "PublicOrganizationIdentityProvider": {
            "id": [
                546
            ],
            "name": [
                1
            ],
            "description": [
                1
            ],
            "icon": [
                1
            ],
            "allowLogin": [
                4
            ],
            "authorizationUrl": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "Organization": {
            "id": [
                546
            ],
            "ownerId": [
                546
            ],
            "name": [
                1
            ],
            "description": [
                1
            ],
            "configuration": [
                67
            ],
            "tournaments": [
                57
            ],
            "members": [
                54
            ],
            "groups": [
                9
            ],
            "stripeConfigured": [
                4
            ],
            "identityProviders": [
                68,
                {
                    "login": [
                        4,
                        "Boolean!"
                    ]
                }
            ],
            "__typename": [
                1
            ]
        },
        "AccountIdentityProperty": {
            "property": [
                1
            ],
            "value": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "AccountIdentity": {
            "providerId": [
                1
            ],
            "accountId": [
                546
            ],
            "organizationIdentityProviderId": [
                546
            ],
            "properties": [
                70
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "isCreationIdentity": [
                4
            ],
            "organizationIdentityProvider": [
                68
            ],
            "__typename": [
                1
            ]
        },
        "Player": {
            "id": [
                546
            ],
            "username": [
                1
            ],
            "description": [
                1
            ],
            "ownerId": [
                546
            ],
            "organizationCustomId": [
                546
            ],
            "updatedAt": [
                11
            ],
            "createdAt": [
                11
            ],
            "identities": [
                71
            ],
            "owner": [
                75
            ],
            "customFields": [
                22,
                {
                    "properties": [
                        1,
                        "[String!]"
                    ]
                }
            ],
            "guest": [
                89
            ],
            "__typename": [
                1
            ]
        },
        "Players": {
            "edges": [
                74
            ],
            "nodes": [
                72
            ],
            "pageInfo": [
                8
            ],
            "totalCount": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "PlayerEdge": {
            "cursor": [
                1
            ],
            "node": [
                72
            ],
            "__typename": [
                1
            ]
        },
        "Account": {
            "id": [
                546
            ],
            "email": [
                76
            ],
            "permissions": [
                13
            ],
            "profiles": [
                72
            ],
            "identities": [
                71,
                {
                    "properties": [
                        1,
                        "[String!]"
                    ],
                    "providerIds": [
                        546,
                        "[ID!]"
                    ]
                }
            ],
            "__typename": [
                1
            ]
        },
        "EmailAddress": {},
        "IdentityLinkUrl": {
            "url": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "AppFunctionError": {
            "kind": [
                79
            ],
            "code": [
                1
            ],
            "platformCode": [
                80
            ],
            "message": [
                1
            ],
            "field": [
                1
            ],
            "details": [
                1
            ],
            "retryAfterSeconds": [
                81
            ],
            "__typename": [
                1
            ]
        },
        "AppFunctionErrorKind": {},
        "AppFunctionPlatformErrorCode": {},
        "Int": {},
        "AppFunctionResult": {
            "executionId": [
                546
            ],
            "status": [
                83
            ],
            "payload": [
                1
            ],
            "error": [
                78
            ],
            "replayed": [
                4
            ],
            "cached": [
                4
            ],
            "__typename": [
                1
            ]
        },
        "AppFunctionStatus": {},
        "AppConfigEntry": {
            "key": [
                1
            ],
            "type": [
                85
            ],
            "label": [
                1
            ],
            "description": [
                1
            ],
            "value": [
                1
            ],
            "defaultValue": [
                1
            ],
            "public": [
                4
            ],
            "required": [
                4
            ],
            "options": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "AppConfigType": {},
        "EmailTemplate": {
            "id": [
                546
            ],
            "triggerEvent": [
                49
            ],
            "default": [
                4
            ],
            "name": [
                1
            ],
            "title": [
                1
            ],
            "contents": [
                1
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "organizationId": [
                546
            ],
            "__typename": [
                1
            ]
        },
        "EmailTemplates": {
            "edges": [
                88
            ],
            "nodes": [
                86
            ],
            "pageInfo": [
                8
            ],
            "totalCount": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "EmailTemplateEdge": {
            "cursor": [
                1
            ],
            "node": [
                86
            ],
            "__typename": [
                1
            ]
        },
        "GuestProfile": {
            "playerId": [
                546
            ],
            "player": [
                72
            ],
            "email": [
                1
            ],
            "firstName": [
                1
            ],
            "lastName": [
                1
            ],
            "origin": [
                90
            ],
            "guardianPlayerIds": [
                546
            ],
            "wardPlayerIds": [
                546
            ],
            "createdAt": [
                11
            ],
            "__typename": [
                1
            ]
        },
        "GuestOrigin": {},
        "GuestLinkContext": {
            "id": [
                546
            ],
            "purpose": [
                1
            ],
            "data": [
                1
            ],
            "expiresAt": [
                11
            ],
            "__typename": [
                1
            ]
        },
        "GuestSession": {
            "token": [
                1
            ],
            "playerId": [
                546
            ],
            "origin": [
                93
            ],
            "expiresAt": [
                11
            ],
            "link": [
                91
            ],
            "__typename": [
                1
            ]
        },
        "GuestSessionOrigin": {},
        "GuestMe": {
            "sessionPlayerId": [
                546
            ],
            "actingPlayerId": [
                546
            ],
            "origin": [
                93
            ],
            "expiresAt": [
                11
            ],
            "link": [
                91
            ],
            "profile": [
                89
            ],
            "wards": [
                89
            ],
            "__typename": [
                1
            ]
        },
        "GuestLinkView": {
            "status": [
                96
            ],
            "purpose": [
                1
            ],
            "expiresAt": [
                11
            ],
            "firstName": [
                1
            ],
            "data": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "GuestLinkStatus": {},
        "GuestLinkCreated": {
            "id": [
                546
            ],
            "token": [
                1
            ],
            "expiresAt": [
                11
            ],
            "__typename": [
                1
            ]
        },
        "GuestProfileCreated": {
            "profile": [
                89
            ],
            "created": [
                4
            ],
            "__typename": [
                1
            ]
        },
        "GuestGuardianLink": {
            "id": [
                546
            ],
            "guardianPlayerId": [
                546
            ],
            "wardPlayerId": [
                546
            ],
            "createdAt": [
                11
            ],
            "__typename": [
                1
            ]
        },
        "GuestConfiguration": {
            "selfEntry": [
                101
            ],
            "sessionTtlMinutes": [
                81
            ],
            "maxWardsPerGuardian": [
                81
            ],
            "__typename": [
                1
            ]
        },
        "GuestSelfEntryMode": {},
        "AppFunctionJournalError": {
            "kind": [
                1
            ],
            "code": [
                1
            ],
            "message": [
                1
            ],
            "field": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "AppFunctionExecutedPayload": {
            "_typename": [
                1
            ],
            "installationId": [
                546
            ],
            "functionName": [
                1
            ],
            "executionId": [
                1
            ],
            "trigger": [
                1
            ],
            "callerKind": [
                1
            ],
            "callerId": [
                1
            ],
            "status": [
                1
            ],
            "durationMs": [
                81
            ],
            "instructions": [
                17
            ],
            "opCalls": [
                81
            ],
            "emails": [
                81
            ],
            "timers": [
                81
            ],
            "error": [
                102
            ],
            "__typename": [
                1
            ]
        },
        "AppFunctionLogPayload": {
            "_typename": [
                1
            ],
            "level": [
                1
            ],
            "message": [
                1
            ],
            "fields": [
                1
            ],
            "at": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "AppFunctionDeadLetterPayload": {
            "_typename": [
                1
            ],
            "installationId": [
                546
            ],
            "functionName": [
                1
            ],
            "trigger": [
                1
            ],
            "queue": [
                1
            ],
            "jobId": [
                1
            ],
            "attempts": [
                81
            ],
            "input": [
                1
            ],
            "error": [
                102
            ],
            "__typename": [
                1
            ]
        },
        "AppAuditPayload": {
            "_typename": [
                1
            ],
            "appSlug": [
                1
            ],
            "installationId": [
                546
            ],
            "auditType": [
                1
            ],
            "data": [
                1
            ],
            "executionId": [
                1
            ],
            "ip": [
                1
            ],
            "userAgent": [
                1
            ],
            "callerKind": [
                1
            ],
            "callerId": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "AppConfigChange": {
            "key": [
                1
            ],
            "previous": [
                1
            ],
            "value": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "AppConfigUpdatedPayload": {
            "_typename": [
                1
            ],
            "installationId": [
                546
            ],
            "version": [
                81
            ],
            "changes": [
                107
            ],
            "__typename": [
                1
            ]
        },
        "AppInstallationPinnedPayload": {
            "_typename": [
                1
            ],
            "installationId": [
                546
            ],
            "fromVersion": [
                1
            ],
            "toVersion": [
                1
            ],
            "addedPermissions": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "AppQuotaWarningPayload": {
            "_typename": [
                1
            ],
            "limit": [
                1
            ],
            "usage": [
                17
            ],
            "max": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "PermissionDefinitionDto": {
            "id": [
                1
            ],
            "owner": [
                112
            ],
            "description": [
                1
            ],
            "resources": [
                1
            ],
            "appSlug": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "PermissionDefinitionOwner": {},
        "FrontendModulePropOptionModel": {
            "label": [
                1
            ],
            "value": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "FrontendModulePropSchemaModel": {
            "key": [
                1
            ],
            "type": [
                115
            ],
            "label": [
                1
            ],
            "description": [
                1
            ],
            "required": [
                4
            ],
            "defaultValue": [
                1
            ],
            "options": [
                113
            ],
            "param": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "FrontendModulePropType": {},
        "FrontendModuleEventModel": {
            "name": [
                1
            ],
            "description": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "FrontendModuleModel": {
            "name": [
                1
            ],
            "displayName": [
                1
            ],
            "description": [
                1
            ],
            "exportName": [
                1
            ],
            "version": [
                1
            ],
            "propsSchema": [
                114
            ],
            "events": [
                116
            ],
            "__typename": [
                1
            ]
        },
        "ExtensionPointSizeModel": {
            "maxWidth": [
                81
            ],
            "maxHeight": [
                81
            ],
            "__typename": [
                1
            ]
        },
        "ExtensionPointModel": {
            "type": [
                120
            ],
            "label": [
                1
            ],
            "activePages": [
                1
            ],
            "size": [
                118
            ],
            "__typename": [
                1
            ]
        },
        "ExtensionPointType": {},
        "AppFieldDeclModel": {
            "name": [
                1
            ],
            "type": [
                122
            ],
            "required": [
                4
            ],
            "options": [
                1
            ],
            "fields": [
                121
            ],
            "items": [
                121
            ],
            "maxLength": [
                81
            ],
            "min": [
                17
            ],
            "max": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "AppFieldType": {},
        "AppConfigDeclModel": {
            "key": [
                1
            ],
            "type": [
                85
            ],
            "label": [
                1
            ],
            "description": [
                1
            ],
            "required": [
                4
            ],
            "defaultValue": [
                1
            ],
            "options": [
                1
            ],
            "min": [
                17
            ],
            "max": [
                17
            ],
            "pattern": [
                1
            ],
            "public": [
                4
            ],
            "__typename": [
                1
            ]
        },
        "AppCustomPermissionDeclModel": {
            "name": [
                1
            ],
            "description": [
                1
            ],
            "resources": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "AppStorageCollectionDeclModel": {
            "name": [
                1
            ],
            "ttlSeconds": [
                81
            ],
            "__typename": [
                1
            ]
        },
        "AppStorageDeclModel": {
            "collections": [
                125
            ],
            "__typename": [
                1
            ]
        },
        "AppOperationDeclModel": {
            "name": [
                1
            ],
            "file": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "AppEmailTemplateDeclModel": {
            "key": [
                1
            ],
            "subject": [
                1
            ],
            "file": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "AppAuditTypeDeclModel": {
            "type": [
                1
            ],
            "fields": [
                121
            ],
            "__typename": [
                1
            ]
        },
        "AppFunctionTriggerModel": {
            "type": [
                131
            ],
            "readOnly": [
                4
            ],
            "cacheSeconds": [
                81
            ],
            "hookPoint": [
                132
            ],
            "onError": [
                133
            ],
            "timeoutMs": [
                81
            ],
            "events": [
                53
            ],
            "selfTrigger": [
                4
            ],
            "cron": [
                1
            ],
            "timezone": [
                1
            ],
            "lifecycle": [
                134
            ],
            "__typename": [
                1
            ]
        },
        "AppFunctionTriggerType": {},
        "AppHookPoint": {},
        "AppHookErrorPolicy": {},
        "AppLifecycleTransition": {},
        "AppFunctionPreloadVarModel": {
            "name": [
                1
            ],
            "value": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "AppFunctionPreloadDeclModel": {
            "name": [
                1
            ],
            "op": [
                1
            ],
            "vars": [
                135
            ],
            "__typename": [
                1
            ]
        },
        "AppFunctionRequirementDeclModel": {
            "permission": [
                1
            ],
            "resource": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "AppFunctionDeclModel": {
            "name": [
                1
            ],
            "file": [
                1
            ],
            "trigger": [
                130
            ],
            "invoker": [
                139
            ],
            "runAs": [
                140
            ],
            "input": [
                121
            ],
            "output": [
                121
            ],
            "preload": [
                136
            ],
            "requires": [
                137
            ],
            "__typename": [
                1
            ]
        },
        "AppFunctionInvokerKind": {},
        "AppFunctionRunAs": {},
        "AppManifestModel": {
            "version": [
                1
            ],
            "permissions": [
                1
            ],
            "extensions": [
                119
            ],
            "webhookUrl": [
                1
            ],
            "webhookEvents": [
                53
            ],
            "metafieldNamespaces": [
                1
            ],
            "frontendModules": [
                117
            ],
            "extensionCdnPath": [
                1
            ],
            "moduleCdnPath": [
                1
            ],
            "config": [
                123
            ],
            "customPermissions": [
                124
            ],
            "storage": [
                126
            ],
            "operations": [
                127
            ],
            "emailTemplates": [
                128
            ],
            "auditTypes": [
                129
            ],
            "functions": [
                138
            ],
            "codeAuthorized": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "CustomDomainSslValidationRecord": {
            "txt_name": [
                1
            ],
            "txt_value": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "CustomDomainSslValidationError": {
            "message": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "CustomDomainSsl": {
            "status": [
                145
            ],
            "validation_errors": [
                143
            ],
            "validation_records": [
                142
            ],
            "__typename": [
                1
            ]
        },
        "CustomDomainValidationStatus": {},
        "CustomDomainOwnershipVerification": {
            "name": [
                1
            ],
            "value": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "CustomDomainData": {
            "hostname": [
                1
            ],
            "ownership_verification": [
                146
            ],
            "ssl": [
                144
            ],
            "status": [
                148
            ],
            "verification_errors": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "CustomDomainStatus": {},
        "PlatformCdnFilePageConfig": {
            "path": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "PlatformCdnFileConfigs": {
            "pageConfig": [
                149
            ],
            "__typename": [
                1
            ]
        },
        "PlatformCdnFile": {
            "id": [
                546
            ],
            "platformId": [
                546
            ],
            "platformTemplateId": [
                546
            ],
            "name": [
                1
            ],
            "type": [
                152
            ],
            "updatedAt": [
                11
            ],
            "createdAt": [
                11
            ],
            "config": [
                150
            ],
            "size": [
                17
            ],
            "prodCdnPath": [
                1
            ],
            "devCdnPath": [
                1
            ],
            "contents": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "PlatformCdnFileType": {},
        "PresignedUrlField": {
            "key": [
                1
            ],
            "value": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "PresignedUrl": {
            "fields": [
                153
            ],
            "url": [
                155
            ],
            "__typename": [
                1
            ]
        },
        "URL": {},
        "AppReleaseFile": {
            "kind": [
                157
            ],
            "name": [
                1
            ],
            "sha256": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "AppReleaseFileKind": {},
        "AppReviewCheck": {
            "name": [
                1
            ],
            "passed": [
                4
            ],
            "details": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "AppReviewResult": {
            "passed": [
                4
            ],
            "checks": [
                158
            ],
            "__typename": [
                1
            ]
        },
        "MarketplaceAppRelease": {
            "id": [
                546
            ],
            "marketplaceAppId": [
                546
            ],
            "version": [
                1
            ],
            "status": [
                161
            ],
            "manifest": [
                141
            ],
            "extensionBundleKey": [
                1
            ],
            "moduleBundleKey": [
                1
            ],
            "releaseNotes": [
                1
            ],
            "reviewResult": [
                159
            ],
            "reviewedAt": [
                11
            ],
            "createdAt": [
                11
            ],
            "files": [
                156
            ],
            "__typename": [
                1
            ]
        },
        "MarketplaceAppReleaseStatus": {},
        "AppReleaseWithUploadUrls": {
            "release": [
                160
            ],
            "extensionUploadUrl": [
                154
            ],
            "moduleUploadUrl": [
                154
            ],
            "__typename": [
                1
            ]
        },
        "AppBundleValidationError": {
            "valid": [
                4
            ],
            "errors": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "MarketplaceApp": {
            "id": [
                546
            ],
            "organizationAppId": [
                546
            ],
            "status": [
                165
            ],
            "manifest": [
                141
            ],
            "name": [
                1
            ],
            "description": [
                1
            ],
            "shortDescription": [
                1
            ],
            "icon": [
                1
            ],
            "screenshots": [
                1
            ],
            "categories": [
                1
            ],
            "version": [
                1
            ],
            "privacyPolicyUrl": [
                1
            ],
            "supportUrl": [
                1
            ],
            "websiteUrl": [
                1
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "slug": [
                1
            ],
            "visibility": [
                166
            ],
            "allowedOrganizationIds": [
                546
            ],
            "reviews": [
                170,
                {
                    "page": [
                        58
                    ]
                }
            ],
            "stats": [
                176
            ],
            "installation": [
                172
            ],
            "pricing": [
                177
            ],
            "__typename": [
                1
            ]
        },
        "MarketplaceAppStatus": {},
        "MarketplaceAppVisibility": {},
        "MarketplaceApps": {
            "edges": [
                168
            ],
            "nodes": [
                164
            ],
            "pageInfo": [
                8
            ],
            "totalCount": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "MarketplaceAppEdge": {
            "cursor": [
                1
            ],
            "node": [
                164
            ],
            "__typename": [
                1
            ]
        },
        "MarketplaceAppReview": {
            "id": [
                546
            ],
            "marketplaceAppId": [
                546
            ],
            "organizationId": [
                546
            ],
            "accountId": [
                546
            ],
            "rating": [
                81
            ],
            "title": [
                1
            ],
            "body": [
                1
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "__typename": [
                1
            ]
        },
        "MarketplaceAppReviews": {
            "edges": [
                171
            ],
            "nodes": [
                169
            ],
            "pageInfo": [
                8
            ],
            "totalCount": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "MarketplaceAppReviewEdge": {
            "cursor": [
                1
            ],
            "node": [
                169
            ],
            "__typename": [
                1
            ]
        },
        "MarketplaceAppInstallation": {
            "id": [
                546
            ],
            "marketplaceAppId": [
                546
            ],
            "organizationId": [
                546
            ],
            "installedById": [
                546
            ],
            "status": [
                173
            ],
            "grantedPermissions": [
                1
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "release": [
                160
            ],
            "configVersion": [
                81
            ],
            "functionsEnabled": [
                4
            ],
            "disabledFunctions": [
                1
            ],
            "marketplaceApp": [
                164
            ],
            "__typename": [
                1
            ]
        },
        "MarketplaceInstallationStatus": {},
        "MarketplaceAppInstallations": {
            "edges": [
                175
            ],
            "nodes": [
                172
            ],
            "pageInfo": [
                8
            ],
            "totalCount": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "MarketplaceAppInstallationEdge": {
            "cursor": [
                1
            ],
            "node": [
                172
            ],
            "__typename": [
                1
            ]
        },
        "MarketplaceAppStats": {
            "totalInstallations": [
                81
            ],
            "averageRating": [
                17
            ],
            "totalReviews": [
                81
            ],
            "__typename": [
                1
            ]
        },
        "MarketplaceAppPricing": {
            "id": [
                546
            ],
            "marketplaceAppId": [
                546
            ],
            "type": [
                178
            ],
            "priceAmountCents": [
                81
            ],
            "currency": [
                1
            ],
            "trialDays": [
                81
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "__typename": [
                1
            ]
        },
        "MarketplacePricingType": {},
        "Configuration": {
            "id": [
                546
            ],
            "name": [
                1
            ],
            "description": [
                1
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "configuration": [
                180
            ],
            "createdById": [
                546
            ],
            "organizationId": [
                546
            ],
            "__typename": [
                1
            ]
        },
        "ConfigurationProperties": {
            "on_StepConfiguration": [
                30
            ],
            "on_TournamentConfiguration": [
                45
            ],
            "__typename": [
                1
            ]
        },
        "LeaderboardSeasonBucketScore": {
            "id": [
                546
            ],
            "rank": [
                17
            ],
            "lastScore": [
                17
            ],
            "lastRank": [
                81
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "score": [
                17
            ],
            "leaderboardSeasonBucketId": [
                546
            ],
            "playerProfileId": [
                546
            ],
            "__typename": [
                1
            ]
        },
        "LeaderboardSeasonBucketScores": {
            "edges": [
                183
            ],
            "nodes": [
                181
            ],
            "pageInfo": [
                8
            ],
            "totalCount": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "LeaderboardSeasonBucketScoreEdge": {
            "cursor": [
                1
            ],
            "node": [
                181
            ],
            "__typename": [
                1
            ]
        },
        "Leaderboard": {
            "id": [
                546
            ],
            "organizationId": [
                546
            ],
            "ownerId": [
                546
            ],
            "name": [
                1
            ],
            "description": [
                1
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "__typename": [
                1
            ]
        },
        "Leaderboards": {
            "edges": [
                186
            ],
            "nodes": [
                184
            ],
            "pageInfo": [
                8
            ],
            "totalCount": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "LeaderboardEdge": {
            "cursor": [
                1
            ],
            "node": [
                184
            ],
            "__typename": [
                1
            ]
        },
        "LeaderboardSeason": {
            "id": [
                546
            ],
            "leaderboardId": [
                546
            ],
            "name": [
                1
            ],
            "start": [
                11
            ],
            "end": [
                11
            ],
            "startingScore": [
                17
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "__typename": [
                1
            ]
        },
        "LeaderboardSeasons": {
            "edges": [
                189
            ],
            "nodes": [
                187
            ],
            "pageInfo": [
                8
            ],
            "totalCount": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "LeaderboardSeasonEdge": {
            "cursor": [
                1
            ],
            "node": [
                187
            ],
            "__typename": [
                1
            ]
        },
        "LeaderboardSeasonBucket": {
            "id": [
                546
            ],
            "seasonId": [
                546
            ],
            "name": [
                1
            ],
            "minScore": [
                17
            ],
            "scoreCalculationType": [
                191
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "__typename": [
                1
            ]
        },
        "LeaderboardScoreCalculationType": {},
        "LeaderboardSeasonBuckets": {
            "edges": [
                193
            ],
            "nodes": [
                190
            ],
            "pageInfo": [
                8
            ],
            "totalCount": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "LeaderboardSeasonBucketEdge": {
            "cursor": [
                1
            ],
            "node": [
                190
            ],
            "__typename": [
                1
            ]
        },
        "RuleEngineEngineTimingStats": {
            "conditionEvalMs": [
                17
            ],
            "actionExecMs": [
                17
            ],
            "totalMs": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "RuleEngineConditionEvaluationResult": {
            "matched": [
                4
            ],
            "value": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "RuleEngineLuaExecutionErrorDetail": {
            "code": [
                1
            ],
            "message": [
                1
            ],
            "hint": [
                1
            ],
            "stackHint": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "RuleEngineManualOverrideContext": {
            "overriddenBy": [
                546
            ],
            "reason": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "RuleEngineAdvancementRuleFiredPayload": {
            "_typename": [
                1
            ],
            "ruleId": [
                546
            ],
            "ruleName": [
                1
            ],
            "ruleSetId": [
                546
            ],
            "ruleSetVersion": [
                81
            ],
            "triggerType": [
                199
            ],
            "triggerEventTypename": [
                1
            ],
            "triggerEventJson": [
                1
            ],
            "conditionSource": [
                1
            ],
            "conditionResult": [
                195
            ],
            "actionSource": [
                1
            ],
            "engineTiming": [
                194
            ],
            "printOutput": [
                1
            ],
            "printOutputTruncated": [
                4
            ],
            "error": [
                196
            ],
            "manualOverride": [
                197
            ],
            "__typename": [
                1
            ]
        },
        "RuleTriggerType": {},
        "RuleEngineCrossStepTransferredPayload": {
            "_typename": [
                1
            ],
            "sourceStepId": [
                546
            ],
            "targetStepId": [
                546
            ],
            "dataSource": [
                201
            ],
            "keyCount": [
                81
            ],
            "firstKeySamples": [
                1
            ],
            "engineTiming": [
                194
            ],
            "error": [
                196
            ],
            "__typename": [
                1
            ]
        },
        "CrossStepDataSource": {},
        "RuleEngineEffectAdvancePayload": {
            "_typename": [
                1
            ],
            "effectKind": [
                203
            ],
            "targetTeamId": [
                546
            ],
            "fromStepId": [
                546
            ],
            "toStepId": [
                546
            ],
            "beforeStatus": [
                204
            ],
            "afterStatus": [
                204
            ],
            "applied": [
                4
            ],
            "skipReason": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "JournalEffectKind": {},
        "TeamScopeStatus": {},
        "RuleEngineEffectCreateGroupPayload": {
            "_typename": [
                1
            ],
            "effectKind": [
                203
            ],
            "stepId": [
                546
            ],
            "groupId": [
                546
            ],
            "groupOrder": [
                81
            ],
            "applied": [
                4
            ],
            "skipReason": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "RuleEngineEffectEliminatePayload": {
            "_typename": [
                1
            ],
            "effectKind": [
                203
            ],
            "targetTeamId": [
                546
            ],
            "stepId": [
                546
            ],
            "beforeStatus": [
                204
            ],
            "afterStatus": [
                204
            ],
            "applied": [
                4
            ],
            "skipReason": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "RuleEngineEffectEmitSeedingPinPayload": {
            "_typename": [
                1
            ],
            "effectKind": [
                203
            ],
            "stepId": [
                546
            ],
            "groupId": [
                546
            ],
            "gameId": [
                546
            ],
            "slotIndex": [
                81
            ],
            "targetTeamId": [
                546
            ],
            "applied": [
                4
            ],
            "skipReason": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "RuleEngineEffectEndStepPayload": {
            "_typename": [
                1
            ],
            "effectKind": [
                203
            ],
            "stepId": [
                546
            ],
            "beforeStepStatus": [
                209
            ],
            "afterStepStatus": [
                209
            ],
            "applied": [
                4
            ],
            "skipReason": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "StepStatus": {},
        "RuleEngineEffectSetMetadataPayload": {
            "_typename": [
                1
            ],
            "effectKind": [
                203
            ],
            "targetType": [
                211
            ],
            "targetId": [
                546
            ],
            "key": [
                1
            ],
            "beforeValueJson": [
                1
            ],
            "afterValueJson": [
                1
            ],
            "applied": [
                4
            ],
            "skipReason": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "MetadataObjectType": {},
        "RuleEngineGenerationScriptRanPayload": {
            "_typename": [
                1
            ],
            "stepId": [
                546
            ],
            "script": [
                1
            ],
            "engineTiming": [
                194
            ],
            "printOutput": [
                1
            ],
            "printOutputTruncated": [
                4
            ],
            "error": [
                196
            ],
            "__typename": [
                1
            ]
        },
        "RuleEngineManualOverridePayload": {
            "_typename": [
                1
            ],
            "ruleId": [
                546
            ],
            "overriddenBy": [
                546
            ],
            "reason": [
                1
            ],
            "effect": [
                214
            ],
            "__typename": [
                1
            ]
        },
        "ManualOverrideEffect": {},
        "LeaderboardFeedReconcileFailedPayload": {
            "_typename": [
                1
            ],
            "feedId": [
                546
            ],
            "sourceKey": [
                1
            ],
            "errorMessage": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "OpenPoolJournalScoreRow": {
            "tournamentTeamId": [
                546
            ],
            "score": [
                17
            ],
            "isWinner": [
                4
            ],
            "isForfeited": [
                4
            ],
            "__typename": [
                1
            ]
        },
        "TournamentOpenPoolMatchCorrectedPayload": {
            "_typename": [
                1
            ],
            "tournamentId": [
                546
            ],
            "stepId": [
                546
            ],
            "groupId": [
                546
            ],
            "matchId": [
                546
            ],
            "gameId": [
                546
            ],
            "previousScores": [
                216
            ],
            "scores": [
                216
            ],
            "__typename": [
                1
            ]
        },
        "TournamentOpenPoolMatchCancelledPayload": {
            "_typename": [
                1
            ],
            "tournamentId": [
                546
            ],
            "stepId": [
                546
            ],
            "groupId": [
                546
            ],
            "matchId": [
                546
            ],
            "gameId": [
                546
            ],
            "previousScores": [
                216
            ],
            "scores": [
                216
            ],
            "wasEnded": [
                4
            ],
            "cancelReason": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "TournamentOpenPoolClosedPayload": {
            "_typename": [
                1
            ],
            "tournamentId": [
                546
            ],
            "stepId": [
                546
            ],
            "cancelledMatchCount": [
                81
            ],
            "__typename": [
                1
            ]
        },
        "TournamentOpenPoolReopenedPayload": {
            "_typename": [
                1
            ],
            "tournamentId": [
                546
            ],
            "stepId": [
                546
            ],
            "__typename": [
                1
            ]
        },
        "LeaderboardFeed": {
            "id": [
                546
            ],
            "leaderboardId": [
                546
            ],
            "tournamentId": [
                546
            ],
            "stepId": [
                546
            ],
            "seasonId": [
                546
            ],
            "winPoints": [
                17
            ],
            "lossPoints": [
                17
            ],
            "drawPoints": [
                17
            ],
            "forfeitPoints": [
                17
            ],
            "placementPoints": [
                17
            ],
            "enabled": [
                4
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "__typename": [
                1
            ]
        },
        "LeaderboardFeeds": {
            "edges": [
                223
            ],
            "nodes": [
                221
            ],
            "pageInfo": [
                8
            ],
            "totalCount": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "LeaderboardFeedEdge": {
            "cursor": [
                1
            ],
            "node": [
                221
            ],
            "__typename": [
                1
            ]
        },
        "LeaderboardFeedReconcileResult": {
            "feedId": [
                546
            ],
            "sourcesChecked": [
                81
            ],
            "entriesWritten": [
                81
            ],
            "pointsDelta": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "IdentityProviderRequirements": {
            "requiredFields": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "PublicIdentityProvider": {
            "id": [
                546
            ],
            "name": [
                1
            ],
            "description": [
                1
            ],
            "icon": [
                1
            ],
            "availability": [
                227
            ],
            "requirements": [
                225
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "__typename": [
                1
            ]
        },
        "IdentityProviderAvailability": {},
        "AppRelease": {
            "id": [
                546
            ],
            "appId": [
                546
            ],
            "version": [
                1
            ],
            "notes": [
                1
            ],
            "manifest": [
                141
            ],
            "status": [
                229
            ],
            "reviewResult": [
                159
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "__typename": [
                1
            ]
        },
        "AppReleaseStatus": {},
        "OrganizationAppConfigMetadata": {
            "loginUrl": [
                1
            ],
            "consentUrl": [
                1
            ],
            "creatorId": [
                1
            ],
            "requiresConsent": [
                4
            ],
            "public": [
                4
            ],
            "__typename": [
                1
            ]
        },
        "OrganizationAppConfig": {
            "name": [
                1
            ],
            "organizationId": [
                546
            ],
            "redirectUrls": [
                1
            ],
            "logoutRedirectUrls": [
                1
            ],
            "scope": [
                1
            ],
            "metadata": [
                230
            ],
            "__typename": [
                1
            ]
        },
        "OrganizationApp": {
            "id": [
                1
            ],
            "name": [
                1
            ],
            "description": [
                1
            ],
            "creatorId": [
                546
            ],
            "organizationId": [
                546
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "secret": [
                1
            ],
            "public": [
                4
            ],
            "icon": [
                1
            ],
            "shortDescription": [
                1
            ],
            "wellPlayedAccountLogin": [
                4
            ],
            "configuration": [
                231
            ],
            "creator": [
                75
            ],
            "manifest": [
                141
            ],
            "releases": [
                228
            ],
            "appWebhooks": [
                235
            ],
            "__typename": [
                1
            ]
        },
        "OrganizationApps": {
            "edges": [
                234
            ],
            "nodes": [
                232
            ],
            "pageInfo": [
                8
            ],
            "totalCount": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "OrganizationAppEdge": {
            "cursor": [
                1
            ],
            "node": [
                232
            ],
            "__typename": [
                1
            ]
        },
        "AppWebhook": {
            "id": [
                546
            ],
            "appId": [
                546
            ],
            "installationId": [
                546
            ],
            "organizationId": [
                546
            ],
            "url": [
                1
            ],
            "events": [
                1
            ],
            "active": [
                4
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "secret": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "OrganizationAttachedApp": {
            "organizationId": [
                546
            ],
            "groupId": [
                546
            ],
            "appId": [
                1
            ],
            "permissions": [
                13
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "app": [
                232
            ],
            "group": [
                9
            ],
            "__typename": [
                1
            ]
        },
        "OrganizationAttachedApps": {
            "edges": [
                238
            ],
            "nodes": [
                236
            ],
            "pageInfo": [
                8
            ],
            "totalCount": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "OrganizationAttachedAppEdge": {
            "cursor": [
                1
            ],
            "node": [
                236
            ],
            "__typename": [
                1
            ]
        },
        "OrganizationIdentityProvider": {
            "enabled": [
                4
            ],
            "requiredForPlayerValidation": [
                4
            ],
            "allowLogin": [
                4
            ],
            "description": [
                1
            ],
            "icon": [
                1
            ],
            "id": [
                546
            ],
            "identityProviderId": [
                546
            ],
            "configuration": [
                240
            ],
            "name": [
                1
            ],
            "organizationId": [
                546
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "parentIdentityProvider": [
                226
            ],
            "__typename": [
                1
            ]
        },
        "IdentityProviderConfigurations": {
            "on_OAuthClientConfiguration": [
                241
            ],
            "on_OpenidConfiguration": [
                244
            ],
            "__typename": [
                1
            ]
        },
        "OAuthClientConfiguration": {
            "authorizationEndpoint": [
                1
            ],
            "dataRetrievers": [
                7
            ],
            "issuer": [
                1
            ],
            "providerType": [
                242
            ],
            "clientId": [
                1
            ],
            "clientSecret": [
                1
            ],
            "tokenEndpointAuthMethod": [
                243
            ],
            "redirectUrl": [
                1
            ],
            "tokenEndpoint": [
                1
            ],
            "authorizationUrl": [
                1
            ],
            "linkRedirectUrl": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "IdentityProviderType": {},
        "OauthEndpointAuthMethod": {},
        "OpenidConfiguration": {
            "authorizationEndpoint": [
                1
            ],
            "dataRetrievers": [
                7
            ],
            "issuer": [
                1
            ],
            "providerType": [
                242
            ],
            "clientId": [
                1
            ],
            "clientSecret": [
                1
            ],
            "redirectUrl": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "WebhookDeliveryFailedPayload": {
            "_typename": [
                1
            ],
            "webhookId": [
                546
            ],
            "eventType": [
                1
            ],
            "messageId": [
                1
            ],
            "attempt": [
                81
            ],
            "maxAttempts": [
                81
            ],
            "reason": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "Webhook": {
            "id": [
                546
            ],
            "organizationId": [
                546
            ],
            "events": [
                53
            ],
            "url": [
                1
            ],
            "description": [
                1
            ],
            "active": [
                4
            ],
            "secret": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "PlayerSkillRating": {
            "id": [
                546
            ],
            "playerProfileId": [
                546
            ],
            "ratingId": [
                546
            ],
            "value": [
                17
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "player": [
                72
            ],
            "__typename": [
                1
            ]
        },
        "TournamentsStepResetCascadeInfo": {
            "affectedSteps": [
                81
            ],
            "affectedTeams": [
                81
            ],
            "__typename": [
                1
            ]
        },
        "TournamentsStepResetPayload": {
            "_typename": [
                1
            ],
            "stepId": [
                546
            ],
            "previousStatus": [
                209
            ],
            "newStatus": [
                209
            ],
            "reason": [
                1
            ],
            "cascade": [
                248
            ],
            "__typename": [
                1
            ]
        },
        "TournamentsStepGeneratedPayload": {
            "_typename": [
                1
            ],
            "stepId": [
                546
            ],
            "ruleSetId": [
                546
            ],
            "groupCount": [
                81
            ],
            "gameCount": [
                81
            ],
            "seededTeamCount": [
                81
            ],
            "engineTimingMs": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "SeedingPin": {
            "teamId": [
                546
            ],
            "groupId": [
                546
            ],
            "gameId": [
                546
            ],
            "slotIndex": [
                81
            ],
            "__typename": [
                1
            ]
        },
        "TournamentStepGroupRoundGameMatch": {
            "id": [
                546
            ],
            "order": [
                17
            ],
            "status": [
                253
            ],
            "tournamentStepGroupRoundGameId": [
                546
            ],
            "configuration": [
                25
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "__typename": [
                1
            ]
        },
        "MatchStatus": {},
        "TournamentStepGroupRoundGameMatches": {
            "edges": [
                255
            ],
            "nodes": [
                252
            ],
            "pageInfo": [
                8
            ],
            "totalCount": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "TournamentStepGroupRoundGameMatchEdge": {
            "cursor": [
                1
            ],
            "node": [
                252
            ],
            "__typename": [
                1
            ]
        },
        "OrganizationPaymentCollectionConfiguration": {
            "wellPlayedFeePercent": [
                17
            ],
            "wellPlayedMinimalFee": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "TournamentTeamMemberDto": {
            "id": [
                546
            ],
            "status": [
                258
            ],
            "tournamentTeamId": [
                546
            ],
            "playerProfileId": [
                546
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "team": [
                261
            ],
            "__typename": [
                1
            ]
        },
        "TournamentTeamMemberStatus": {},
        "TeamMembers": {
            "edges": [
                260
            ],
            "nodes": [
                257
            ],
            "pageInfo": [
                8
            ],
            "totalCount": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "TournamentTeamMemberEdge": {
            "cursor": [
                1
            ],
            "node": [
                257
            ],
            "__typename": [
                1
            ]
        },
        "TournamentTeam": {
            "id": [
                546
            ],
            "name": [
                1
            ],
            "tag": [
                1
            ],
            "teamId": [
                546
            ],
            "managerId": [
                546
            ],
            "tournamentId": [
                546
            ],
            "status": [
                59
            ],
            "withdrawnAt": [
                11
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "members": [
                257
            ],
            "eventReservationId": [
                546
            ],
            "customFields": [
                22,
                {
                    "properties": [
                        1,
                        "[String!]"
                    ]
                }
            ],
            "tournament": [
                57
            ],
            "__typename": [
                1
            ]
        },
        "TournamentTeams": {
            "edges": [
                263
            ],
            "nodes": [
                261
            ],
            "pageInfo": [
                8
            ],
            "totalCount": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "TournamentTeamEdge": {
            "cursor": [
                1
            ],
            "node": [
                261
            ],
            "__typename": [
                1
            ]
        },
        "TournamentTeamScore": {
            "teamId": [
                546
            ],
            "score": [
                17
            ],
            "rank": [
                81
            ],
            "status": [
                204
            ],
            "team": [
                261
            ],
            "__typename": [
                1
            ]
        },
        "TournamentStep": {
            "id": [
                546
            ],
            "tournamentId": [
                546
            ],
            "name": [
                1
            ],
            "description": [
                1
            ],
            "order": [
                17
            ],
            "type": [
                266
            ],
            "status": [
                209
            ],
            "configuration": [
                30
            ],
            "seedingOrder": [
                546
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "teamScores": [
                264
            ],
            "tournament": [
                57
            ],
            "manualPins": [
                251
            ],
            "openPool": [
                353
            ],
            "__typename": [
                1
            ]
        },
        "StepType": {},
        "Tournaments": {
            "edges": [
                268
            ],
            "nodes": [
                57
            ],
            "pageInfo": [
                8
            ],
            "totalCount": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "TournamentEdge": {
            "cursor": [
                1
            ],
            "node": [
                57
            ],
            "__typename": [
                1
            ]
        },
        "RegistrationSeries": {
            "id": [
                546
            ],
            "name": [
                1
            ],
            "maxActiveRegistrations": [
                81
            ],
            "maxActiveWaitlistEntries": [
                81
            ],
            "allowWaitlistWhileRegistered": [
                4
            ],
            "leaveWaitlistsOnRegistration": [
                4
            ],
            "releasePolicy": [
                270
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "__typename": [
                1
            ]
        },
        "RegistrationSeriesReleasePolicy": {},
        "RegistrationSeriesPage": {
            "edges": [
                272
            ],
            "nodes": [
                269
            ],
            "pageInfo": [
                8
            ],
            "totalCount": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "RegistrationSeriesEdge": {
            "cursor": [
                1
            ],
            "node": [
                269
            ],
            "__typename": [
                1
            ]
        },
        "RegistrationSeriesEntry": {
            "kind": [
                274
            ],
            "status": [
                1
            ],
            "isManager": [
                4
            ],
            "eventId": [
                546
            ],
            "ticketConfigurationId": [
                546
            ],
            "reservationId": [
                546
            ],
            "waitlistEntryId": [
                546
            ],
            "tournamentId": [
                546
            ],
            "tournamentTeamId": [
                546
            ],
            "startsAt": [
                11
            ],
            "endsAt": [
                11
            ],
            "__typename": [
                1
            ]
        },
        "RegistrationSeriesEntryKind": {},
        "TournamentStepGroupRoundGame": {
            "id": [
                546
            ],
            "configuration": [
                26
            ],
            "status": [
                276
            ],
            "order": [
                17
            ],
            "tournamentStepGroupRoundId": [
                546
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "matches": [
                252
            ],
            "gameLinks": [
                279
            ],
            "winningGameId": [
                546
            ],
            "losingGameId": [
                546
            ],
            "__typename": [
                1
            ]
        },
        "TournamentGameStatus": {},
        "TournamentStepGroupRound": {
            "id": [
                546
            ],
            "name": [
                1
            ],
            "configuration": [
                28
            ],
            "tournamentStepGroupId": [
                546
            ],
            "order": [
                17
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "games": [
                275
            ],
            "__typename": [
                1
            ]
        },
        "TournamentStepGroup": {
            "id": [
                546
            ],
            "name": [
                1
            ],
            "description": [
                1
            ],
            "configuration": [
                29
            ],
            "tournamentStepId": [
                546
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "order": [
                17
            ],
            "rounds": [
                277
            ],
            "__typename": [
                1
            ]
        },
        "GameLink": {
            "id": [
                546
            ],
            "sourceGameId": [
                546
            ],
            "targetGameId": [
                546
            ],
            "outcome": [
                280
            ],
            "__typename": [
                1
            ]
        },
        "GameLinkOutcome": {},
        "TournamentStepGroupRoundGameMatchScore": {
            "id": [
                546
            ],
            "matchId": [
                546
            ],
            "teamId": [
                546
            ],
            "score": [
                17
            ],
            "status": [
                282
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "__typename": [
                1
            ]
        },
        "MatchScoreStatus": {},
        "TournamentStepGroupRoundGameMatchScores": {
            "edges": [
                284
            ],
            "nodes": [
                281
            ],
            "pageInfo": [
                8
            ],
            "totalCount": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "TournamentStepGroupRoundGameMatchScoreEdge": {
            "cursor": [
                1
            ],
            "node": [
                281
            ],
            "__typename": [
                1
            ]
        },
        "TournamentAdmin": {
            "id": [
                546
            ],
            "tournamentId": [
                546
            ],
            "accountId": [
                546
            ],
            "permissions": [
                286
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "account": [
                75
            ],
            "__typename": [
                1
            ]
        },
        "TournamentAdminPermissions": {},
        "RuleActionModel": {
            "type": [
                288
            ],
            "script": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "RuleActionType": {},
        "AdvancementRuleModel": {
            "id": [
                546
            ],
            "name": [
                1
            ],
            "description": [
                1
            ],
            "order": [
                81
            ],
            "triggerType": [
                199
            ],
            "triggerScope": [
                1
            ],
            "condition": [
                1
            ],
            "actions": [
                287
            ],
            "autoExecute": [
                4
            ],
            "allowManualOverride": [
                4
            ],
            "enabled": [
                4
            ],
            "purpose": [
                290
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "__typename": [
                1
            ]
        },
        "AdvancementRulePurpose": {},
        "TiebreakerRuleModel": {
            "id": [
                546
            ],
            "order": [
                81
            ],
            "type": [
                292
            ],
            "formula": [
                1
            ],
            "sortOrder": [
                293
            ],
            "__typename": [
                1
            ]
        },
        "TiebreakerType": {},
        "SortOrder": {},
        "ScoringRuleSetModel": {
            "id": [
                546
            ],
            "aggregation": [
                295
            ],
            "formula": [
                1
            ],
            "winPoints": [
                81
            ],
            "lossPoints": [
                81
            ],
            "drawPoints": [
                81
            ],
            "forfeitPoints": [
                81
            ],
            "tiebreakers": [
                291
            ],
            "__typename": [
                1
            ]
        },
        "ScoreAggregationType": {},
        "GameTemplateModel": {
            "id": [
                546
            ],
            "order": [
                81
            ],
            "teamSlots": [
                81
            ],
            "bestOf": [
                81
            ],
            "onWinTarget": [
                1
            ],
            "onWinSourceSlot": [
                81
            ],
            "onWinTargetSlot": [
                81
            ],
            "onLossTarget": [
                1
            ],
            "onLossSourceSlot": [
                81
            ],
            "onLossTargetSlot": [
                81
            ],
            "__typename": [
                1
            ]
        },
        "RoundTemplateModel": {
            "id": [
                546
            ],
            "name": [
                1
            ],
            "order": [
                81
            ],
            "gameTemplates": [
                296
            ],
            "__typename": [
                1
            ]
        },
        "GroupTemplateModel": {
            "id": [
                546
            ],
            "name": [
                1
            ],
            "description": [
                1
            ],
            "order": [
                81
            ],
            "teamSlotsExpr": [
                1
            ],
            "generationScript": [
                1
            ],
            "bestOfExpr": [
                1
            ],
            "teamSlotsPerGameExpr": [
                1
            ],
            "roundCountExpr": [
                1
            ],
            "roundTemplates": [
                297
            ],
            "__typename": [
                1
            ]
        },
        "StructureTemplateModel": {
            "id": [
                546
            ],
            "groupTemplates": [
                298
            ],
            "__typename": [
                1
            ]
        },
        "CrossStepUsageModel": {
            "type": [
                301
            ],
            "condition": [
                1
            ],
            "formula": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "CrossStepUsageType": {},
        "CrossStepRuleModel": {
            "id": [
                546
            ],
            "sourceStepId": [
                546
            ],
            "sourceRelative": [
                303
            ],
            "dataSource": [
                201
            ],
            "usage": [
                300
            ],
            "__typename": [
                1
            ]
        },
        "StepRelativePosition": {},
        "StepRuleSetModel": {
            "id": [
                546
            ],
            "version": [
                81
            ],
            "presetName": [
                1
            ],
            "teamCount": [
                81
            ],
            "validated": [
                4
            ],
            "validatedAt": [
                11
            ],
            "scoringRuleSet": [
                294
            ],
            "advancementRules": [
                289
            ],
            "crossStepRules": [
                302
            ],
            "structureTemplate": [
                299
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "__typename": [
                1
            ]
        },
        "PresetParameterModel": {
            "name": [
                1
            ],
            "type": [
                306
            ],
            "required": [
                4
            ],
            "defaultValue": [
                1
            ],
            "description": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "PresetParameterType": {},
        "PresetScriptModel": {
            "id": [
                546
            ],
            "name": [
                1
            ],
            "description": [
                1
            ],
            "script": [
                1
            ],
            "parameters": [
                305
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "__typename": [
                1
            ]
        },
        "BuiltinPresetModel": {
            "id": [
                1
            ],
            "displayName": [
                1
            ],
            "description": [
                1
            ],
            "category": [
                309
            ],
            "parameters": [
                305
            ],
            "source": [
                1
            ],
            "supportsPinning": [
                4
            ],
            "supportsGroupPinning": [
                4
            ],
            "supportsSlotPinning": [
                4
            ],
            "__typename": [
                1
            ]
        },
        "BuiltinPresetCategory": {},
        "SourceSnippetLineModel": {
            "lineNumber": [
                81
            ],
            "source": [
                1
            ],
            "isErrorLine": [
                4
            ],
            "__typename": [
                1
            ]
        },
        "ScriptStackFrameModel": {
            "phase": [
                312
            ],
            "line": [
                81
            ],
            "helperName": [
                1
            ],
            "description": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "ScriptErrorPhase": {},
        "ScriptErrorModel": {
            "line": [
                81
            ],
            "column": [
                81
            ],
            "message": [
                1
            ],
            "code": [
                314
            ],
            "phase": [
                312
            ],
            "originHelper": [
                1
            ],
            "hint": [
                1
            ],
            "snippet": [
                310
            ],
            "stackFrames": [
                311
            ],
            "__typename": [
                1
            ]
        },
        "ScriptErrorCode": {},
        "ScriptWarningModel": {
            "line": [
                81
            ],
            "column": [
                81
            ],
            "message": [
                1
            ],
            "code": [
                316
            ],
            "__typename": [
                1
            ]
        },
        "ScriptWarningCode": {},
        "ScriptValidationResultModel": {
            "valid": [
                4
            ],
            "errors": [
                313
            ],
            "warnings": [
                315
            ],
            "__typename": [
                1
            ]
        },
        "SimulatedEffectModel": {
            "type": [
                319
            ],
            "description": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "SimulatedEffectType": {},
        "ScriptSimulationResultModel": {
            "success": [
                4
            ],
            "errors": [
                313
            ],
            "warnings": [
                315
            ],
            "effectsSummary": [
                318
            ],
            "partialEffectsSummary": [
                318
            ],
            "executionTimeMs": [
                81
            ],
            "instructionsUsed": [
                81
            ],
            "__typename": [
                1
            ]
        },
        "LuaErrorDetailModel": {
            "scriptContextType": [
                322
            ],
            "script": [
                1
            ],
            "line": [
                81
            ],
            "column": [
                81
            ],
            "message": [
                1
            ],
            "stack": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "ScriptContextType": {},
        "ValidationErrorModel": {
            "id": [
                546
            ],
            "code": [
                324
            ],
            "message": [
                1
            ],
            "hint": [
                1
            ],
            "invariantCode": [
                325
            ],
            "luaError": [
                321
            ],
            "offender": [
                326
            ],
            "__typename": [
                1
            ]
        },
        "ValidationErrorCode": {},
        "InvariantCode": {},
        "InvariantOffenderUnion": {
            "on_RuleOffenderModel": [
                327
            ],
            "on_CrossStepRuleOffenderModel": [
                329
            ],
            "on_GameOffenderModel": [
                330
            ],
            "on_RoundOffenderModel": [
                332
            ],
            "on_GroupOffenderModel": [
                333
            ],
            "on_TeamOffenderModel": [
                334
            ],
            "on_ScoreRowOffenderModel": [
                335
            ],
            "__typename": [
                1
            ]
        },
        "RuleOffenderModel": {
            "kind": [
                328
            ],
            "ruleId": [
                546
            ],
            "ruleName": [
                1
            ],
            "trigger": [
                199
            ],
            "__typename": [
                1
            ]
        },
        "OffenderKind": {},
        "CrossStepRuleOffenderModel": {
            "kind": [
                328
            ],
            "crossStepRuleId": [
                546
            ],
            "dataSource": [
                201
            ],
            "usage": [
                301
            ],
            "__typename": [
                1
            ]
        },
        "GameOffenderModel": {
            "kind": [
                328
            ],
            "gameId": [
                546
            ],
            "groupIndex": [
                81
            ],
            "roundIndex": [
                81
            ],
            "gameIndex": [
                81
            ],
            "status": [
                331
            ],
            "__typename": [
                1
            ]
        },
        "GameStatus": {},
        "RoundOffenderModel": {
            "kind": [
                328
            ],
            "roundId": [
                546
            ],
            "groupIndex": [
                81
            ],
            "roundIndex": [
                81
            ],
            "__typename": [
                1
            ]
        },
        "GroupOffenderModel": {
            "kind": [
                328
            ],
            "groupId": [
                546
            ],
            "groupIndex": [
                81
            ],
            "groupName": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "TeamOffenderModel": {
            "kind": [
                328
            ],
            "teamId": [
                546
            ],
            "teamName": [
                1
            ],
            "currentStatus": [
                204
            ],
            "__typename": [
                1
            ]
        },
        "ScoreRowOffenderModel": {
            "kind": [
                328
            ],
            "scope": [
                336
            ],
            "scoreRowId": [
                546
            ],
            "teamId": [
                546
            ],
            "score": [
                17
            ],
            "rank": [
                81
            ],
            "status": [
                204
            ],
            "__typename": [
                1
            ]
        },
        "ScoreRowScope": {},
        "InvariantResultModel": {
            "code": [
                325
            ],
            "severity": [
                338
            ],
            "passed": [
                4
            ],
            "message": [
                1
            ],
            "offenders": [
                326
            ],
            "__typename": [
                1
            ]
        },
        "InvariantSeverity": {},
        "RuleFireSummaryModel": {
            "ruleId": [
                546
            ],
            "ruleName": [
                1
            ],
            "trigger": [
                199
            ],
            "fireCount": [
                81
            ],
            "__typename": [
                1
            ]
        },
        "ValidationResultModel": {
            "success": [
                4
            ],
            "durationMs": [
                81
            ],
            "totalMutations": [
                81
            ],
            "invariantResults": [
                337
            ],
            "errors": [
                323
            ],
            "ruleFiredSummary": [
                339
            ],
            "__typename": [
                1
            ]
        },
        "ValidationProgressModel": {
            "stage": [
                342
            ],
            "percent": [
                17
            ],
            "currentPhaseDetail": [
                1
            ],
            "rulesFired": [
                81
            ],
            "totalRulesDeclared": [
                81
            ],
            "totalMutations": [
                81
            ],
            "elapsedMs": [
                81
            ],
            "__typename": [
                1
            ]
        },
        "ValidationStage": {},
        "ValidationJobModel": {
            "id": [
                546
            ],
            "stepRuleSetId": [
                546
            ],
            "status": [
                344
            ],
            "stage": [
                342
            ],
            "progress": [
                341
            ],
            "result": [
                340
            ],
            "errorSummary": [
                1
            ],
            "startedAt": [
                11
            ],
            "completedAt": [
                11
            ],
            "__typename": [
                1
            ]
        },
        "ValidationJobStatus": {},
        "ValidationEventModel": {
            "id": [
                546
            ],
            "jobId": [
                546
            ],
            "sequence": [
                81
            ],
            "timestamp": [
                11
            ],
            "kind": [
                346
            ],
            "summary": [
                1
            ],
            "ruleId": [
                546
            ],
            "crossStepRuleId": [
                546
            ],
            "matchId": [
                546
            ],
            "gameId": [
                546
            ],
            "roundId": [
                546
            ],
            "groupId": [
                546
            ],
            "stepId": [
                546
            ],
            "teamId": [
                546
            ],
            "effectType": [
                347
            ],
            "statusBefore": [
                348
            ],
            "statusAfter": [
                348
            ],
            "__typename": [
                1
            ]
        },
        "ValidationEventKind": {},
        "ValidationEffectType": {},
        "ValidationStatus": {},
        "ValidationJobs": {
            "edges": [
                350
            ],
            "nodes": [
                343
            ],
            "pageInfo": [
                8
            ],
            "totalCount": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "ValidationJobModelEdge": {
            "cursor": [
                1
            ],
            "node": [
                343
            ],
            "__typename": [
                1
            ]
        },
        "ValidationEvents": {
            "edges": [
                352
            ],
            "nodes": [
                345
            ],
            "pageInfo": [
                8
            ],
            "totalCount": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "ValidationEventModelEdge": {
            "cursor": [
                1
            ],
            "node": [
                345
            ],
            "__typename": [
                1
            ]
        },
        "OpenPoolConfiguration": {
            "teamsPerMatch": [
                81
            ],
            "bestOf": [
                81
            ],
            "maxMatchesPerTeam": [
                81
            ],
            "allowRematch": [
                4
            ],
            "allowConcurrentMatches": [
                4
            ],
            "autoJoin": [
                4
            ],
            "enforceTeamMinSize": [
                4
            ],
            "__typename": [
                1
            ]
        },
        "OpenPoolMatchTeam": {
            "teamId": [
                546
            ],
            "team": [
                261
            ],
            "status": [
                282
            ],
            "score": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "OpenPoolMatch": {
            "id": [
                546
            ],
            "gameId": [
                546
            ],
            "groupId": [
                546
            ],
            "stepId": [
                546
            ],
            "tournamentId": [
                546
            ],
            "label": [
                1
            ],
            "order": [
                81
            ],
            "status": [
                253
            ],
            "teams": [
                354
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "__typename": [
                1
            ]
        },
        "OpenPoolMatches": {
            "edges": [
                357
            ],
            "nodes": [
                355
            ],
            "pageInfo": [
                8
            ],
            "totalCount": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "OpenPoolMatchEdge": {
            "cursor": [
                1
            ],
            "node": [
                355
            ],
            "__typename": [
                1
            ]
        },
        "OpenPoolStanding": {
            "teamId": [
                546
            ],
            "team": [
                261
            ],
            "groupId": [
                546
            ],
            "rank": [
                81
            ],
            "status": [
                204
            ],
            "points": [
                17
            ],
            "played": [
                81
            ],
            "wins": [
                81
            ],
            "losses": [
                81
            ],
            "draws": [
                81
            ],
            "forfeits": [
                81
            ],
            "__typename": [
                1
            ]
        },
        "Currency": {
            "id": [
                546
            ],
            "symbol": [
                1
            ],
            "name": [
                1
            ],
            "externalId": [
                1
            ],
            "description": [
                1
            ],
            "hidden": [
                4
            ],
            "organizationId": [
                546
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "metadata": [
                23
            ],
            "__typename": [
                1
            ]
        },
        "Currencies": {
            "edges": [
                361
            ],
            "nodes": [
                359
            ],
            "pageInfo": [
                8
            ],
            "totalCount": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "CurrencyEdge": {
            "cursor": [
                1
            ],
            "node": [
                359
            ],
            "__typename": [
                1
            ]
        },
        "PlayerCurrency": {
            "id": [
                546
            ],
            "playerProfileId": [
                546
            ],
            "currencyId": [
                546
            ],
            "balance": [
                17
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "__typename": [
                1
            ]
        },
        "PlayerCurrencies": {
            "edges": [
                364
            ],
            "nodes": [
                362
            ],
            "pageInfo": [
                8
            ],
            "totalCount": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "PlayerCurrencyEdge": {
            "cursor": [
                1
            ],
            "node": [
                362
            ],
            "__typename": [
                1
            ]
        },
        "UserGroupConfiguration": {
            "maxSize": [
                81
            ],
            "minSize": [
                81
            ],
            "nameMinLength": [
                81
            ],
            "nameMaxLength": [
                81
            ],
            "__typename": [
                1
            ]
        },
        "UserGroupMember": {
            "id": [
                546
            ],
            "groupId": [
                546
            ],
            "playerProfileId": [
                546
            ],
            "status": [
                367
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "__typename": [
                1
            ]
        },
        "UserGroupMemberStatus": {},
        "UserGroup": {
            "id": [
                546
            ],
            "organizationId": [
                546
            ],
            "managerId": [
                546
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "status": [
                369
            ],
            "locked": [
                4
            ],
            "name": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "UserGroupStatus": {},
        "UserGroups": {
            "edges": [
                371
            ],
            "nodes": [
                368
            ],
            "pageInfo": [
                8
            ],
            "totalCount": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "UserGroupEdge": {
            "cursor": [
                1
            ],
            "node": [
                368
            ],
            "__typename": [
                1
            ]
        },
        "UserGroupMembers": {
            "edges": [
                373
            ],
            "nodes": [
                366
            ],
            "pageInfo": [
                8
            ],
            "totalCount": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "UserGroupMemberEdge": {
            "cursor": [
                1
            ],
            "node": [
                366
            ],
            "__typename": [
                1
            ]
        },
        "Position": {
            "x": [
                17
            ],
            "y": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "EventVenueSeatConfiguration": {
            "size": [
                17
            ],
            "svgUrl": [
                1
            ],
            "position": [
                374
            ],
            "__typename": [
                1
            ]
        },
        "EventVenueSeat": {
            "id": [
                546
            ],
            "name": [
                1
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "configuration": [
                375
            ],
            "seatTypeId": [
                546
            ],
            "__typename": [
                1
            ]
        },
        "EventVenueSeatsUpdateResult": {
            "updatedSeats": [
                376
            ],
            "createdSeats": [
                376
            ],
            "deletedSeats": [
                376
            ],
            "__typename": [
                1
            ]
        },
        "EventVenueSeats": {
            "edges": [
                379
            ],
            "nodes": [
                376
            ],
            "pageInfo": [
                8
            ],
            "totalCount": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "EventVenueSeatEdge": {
            "cursor": [
                1
            ],
            "node": [
                376
            ],
            "__typename": [
                1
            ]
        },
        "EventReservationTicketConfiguration": {
            "customFields": [
                22
            ],
            "__typename": [
                1
            ]
        },
        "EventReservationTicket": {
            "id": [
                546
            ],
            "ticketId": [
                546
            ],
            "reservationId": [
                546
            ],
            "groupMemberId": [
                546
            ],
            "seatId": [
                546
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "configuration": [
                380
            ],
            "__typename": [
                1
            ]
        },
        "EventReservationTicketWithQrCode": {
            "id": [
                546
            ],
            "ticketId": [
                546
            ],
            "reservationId": [
                546
            ],
            "groupMemberId": [
                546
            ],
            "seatId": [
                546
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "configuration": [
                380
            ],
            "qrCode": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "EventReservation": {
            "id": [
                546
            ],
            "name": [
                1
            ],
            "status": [
                384
            ],
            "sessionValidUntil": [
                11
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "eventId": [
                546
            ],
            "groupId": [
                546
            ],
            "tickets": [
                381
            ],
            "groupStatus": [
                369
            ],
            "replacesReservationId": [
                546
            ],
            "groupName": [
                1
            ],
            "tournamentTeamIds": [
                546
            ],
            "__typename": [
                1
            ]
        },
        "EventReservationStatus": {},
        "EventReservationWithTicketsAndQrCode": {
            "id": [
                546
            ],
            "name": [
                1
            ],
            "status": [
                384
            ],
            "sessionValidUntil": [
                11
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "eventId": [
                546
            ],
            "groupId": [
                546
            ],
            "groupStatus": [
                369
            ],
            "replacesReservationId": [
                546
            ],
            "groupName": [
                1
            ],
            "tickets": [
                382
            ],
            "__typename": [
                1
            ]
        },
        "EventReservations": {
            "edges": [
                387
            ],
            "nodes": [
                388
            ],
            "pageInfo": [
                8
            ],
            "totalCount": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "OmitObjectTypeEdge": {
            "cursor": [
                1
            ],
            "node": [
                388
            ],
            "__typename": [
                1
            ]
        },
        "OmitObjectType": {
            "id": [
                546
            ],
            "name": [
                1
            ],
            "status": [
                384
            ],
            "sessionValidUntil": [
                11
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "eventId": [
                546
            ],
            "groupId": [
                546
            ],
            "groupStatus": [
                369
            ],
            "replacesReservationId": [
                546
            ],
            "groupName": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "EventReservationValidateAndPay": {
            "paymentUrl": [
                1
            ],
            "clientSecret": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "EventSeat": {
            "id": [
                546
            ],
            "name": [
                1
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "configuration": [
                375
            ],
            "seatTypeId": [
                546
            ],
            "status": [
                391
            ],
            "reservedByTicketId": [
                546
            ],
            "reservedByReservationId": [
                546
            ],
            "reservedByGroupMemberId": [
                546
            ],
            "__typename": [
                1
            ]
        },
        "EventSeatStatus": {},
        "EventSeats": {
            "edges": [
                393
            ],
            "nodes": [
                390
            ],
            "pageInfo": [
                8
            ],
            "totalCount": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "EventSeatEdge": {
            "cursor": [
                1
            ],
            "node": [
                390
            ],
            "__typename": [
                1
            ]
        },
        "EventWaitlistConfiguration": {
            "enabled": [
                4
            ],
            "offerDurationSeconds": [
                81
            ],
            "sameDayOfferDurationSeconds": [
                81
            ],
            "maxQuantity": [
                81
            ],
            "__typename": [
                1
            ]
        },
        "EventSelfServiceConfiguration": {
            "allowCancel": [
                4
            ],
            "allowChange": [
                4
            ],
            "cutoffSeconds": [
                81
            ],
            "changeScope": [
                396
            ],
            "__typename": [
                1
            ]
        },
        "EventReservationChangeScope": {},
        "EventConfiguration": {
            "customFields": [
                18
            ],
            "groupConfiguration": [
                365
            ],
            "maxTicketsPerReservation": [
                17
            ],
            "reservationStatusAfterPayment": [
                398
            ],
            "reservationStatusAfterRegistration": [
                399
            ],
            "sessionDuration": [
                17
            ],
            "allowForNewSessionAfterTimeout": [
                4
            ],
            "seatAssignmentMode": [
                400
            ],
            "allowForMoreTicketsThanGroupMembers": [
                4
            ],
            "waitlist": [
                394
            ],
            "selfService": [
                395
            ],
            "__typename": [
                1
            ]
        },
        "EventReservationStatusAfterPayment": {},
        "EventReservationStatusAfterRegistration": {},
        "SeatAssignmentMode": {},
        "Event": {
            "id": [
                546
            ],
            "title": [
                1
            ],
            "description": [
                1
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "startAt": [
                11
            ],
            "endAt": [
                11
            ],
            "startRegistrationsAt": [
                11
            ],
            "endRegistrationsAt": [
                11
            ],
            "visibleAt": [
                11
            ],
            "configuration": [
                397
            ],
            "eventVenueId": [
                546
            ],
            "organizationId": [
                546
            ],
            "createdById": [
                546
            ],
            "tournamentId": [
                546
            ],
            "registrationSeriesId": [
                546
            ],
            "decryptionKey": [
                1
            ],
            "venue": [
                417
            ],
            "__typename": [
                1
            ]
        },
        "EventInterface": {
            "id": [
                546
            ],
            "title": [
                1
            ],
            "description": [
                1
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "startAt": [
                11
            ],
            "endAt": [
                11
            ],
            "startRegistrationsAt": [
                11
            ],
            "endRegistrationsAt": [
                11
            ],
            "visibleAt": [
                11
            ],
            "configuration": [
                397
            ],
            "eventVenueId": [
                546
            ],
            "organizationId": [
                546
            ],
            "createdById": [
                546
            ],
            "tournamentId": [
                546
            ],
            "registrationSeriesId": [
                546
            ],
            "decryptionKey": [
                1
            ],
            "venue": [
                417
            ],
            "on_Event": [
                401
            ],
            "on_EventWithUserReservation": [
                403
            ],
            "__typename": [
                1
            ]
        },
        "EventWithUserReservation": {
            "id": [
                546
            ],
            "title": [
                1
            ],
            "description": [
                1
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "startAt": [
                11
            ],
            "endAt": [
                11
            ],
            "startRegistrationsAt": [
                11
            ],
            "endRegistrationsAt": [
                11
            ],
            "visibleAt": [
                11
            ],
            "configuration": [
                397
            ],
            "eventVenueId": [
                546
            ],
            "organizationId": [
                546
            ],
            "createdById": [
                546
            ],
            "tournamentId": [
                546
            ],
            "registrationSeriesId": [
                546
            ],
            "decryptionKey": [
                1
            ],
            "venue": [
                417
            ],
            "myReservation": [
                385
            ],
            "__typename": [
                1
            ]
        },
        "Events": {
            "edges": [
                405
            ],
            "nodes": [
                401
            ],
            "pageInfo": [
                8
            ],
            "totalCount": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "EventEdge": {
            "cursor": [
                1
            ],
            "node": [
                401
            ],
            "__typename": [
                1
            ]
        },
        "EventTicketConfigurationConfiguration": {
            "customFields": [
                18
            ],
            "__typename": [
                1
            ]
        },
        "EventTicketConfiguration": {
            "id": [
                546
            ],
            "name": [
                1
            ],
            "description": [
                1
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "price": [
                17
            ],
            "currency": [
                408
            ],
            "maxCount": [
                17
            ],
            "currentCount": [
                17
            ],
            "buyable": [
                4
            ],
            "eventId": [
                546
            ],
            "seatTypeId": [
                546
            ],
            "configuration": [
                406
            ],
            "startsAt": [
                11
            ],
            "endsAt": [
                11
            ],
            "state": [
                409
            ],
            "stateReason": [
                1
            ],
            "tournamentId": [
                546
            ],
            "freeCount": [
                81
            ],
            "effectiveState": [
                410
            ],
            "__typename": [
                1
            ]
        },
        "ShopCurrencies": {},
        "EventSlotState": {},
        "EventSlotEffectiveState": {},
        "EventCalendarGenerateResult": {
            "events": [
                401
            ],
            "createdEventCount": [
                81
            ],
            "existingEventCount": [
                81
            ],
            "createdSlotCount": [
                81
            ],
            "existingSlotCount": [
                81
            ],
            "__typename": [
                1
            ]
        },
        "EventVenueSeatTypeConfiguration": {
            "nonce": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "EventVenueSeatType": {
            "id": [
                546
            ],
            "name": [
                1
            ],
            "description": [
                1
            ],
            "configuration": [
                412
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "venueId": [
                546
            ],
            "__typename": [
                1
            ]
        },
        "EventVenueSeatTypes": {
            "edges": [
                415
            ],
            "nodes": [
                413
            ],
            "pageInfo": [
                8
            ],
            "totalCount": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "EventVenueSeatTypeEdge": {
            "cursor": [
                1
            ],
            "node": [
                413
            ],
            "__typename": [
                1
            ]
        },
        "EventVenueConfiguration": {
            "imageUrl": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "EventVenue": {
            "id": [
                546
            ],
            "name": [
                1
            ],
            "description": [
                1
            ],
            "address": [
                1
            ],
            "city": [
                1
            ],
            "state": [
                1
            ],
            "country": [
                1
            ],
            "postalCode": [
                1
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "configuration": [
                416
            ],
            "organizationId": [
                546
            ],
            "timezone": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "EventVenues": {
            "edges": [
                419
            ],
            "nodes": [
                417
            ],
            "pageInfo": [
                8
            ],
            "totalCount": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "EventVenueEdge": {
            "cursor": [
                1
            ],
            "node": [
                417
            ],
            "__typename": [
                1
            ]
        },
        "EventWaitlistEntry": {
            "id": [
                546
            ],
            "eventId": [
                546
            ],
            "ticketConfigurationId": [
                546
            ],
            "playerId": [
                546
            ],
            "quantity": [
                81
            ],
            "status": [
                421
            ],
            "endedReason": [
                422
            ],
            "position": [
                81
            ],
            "offerReservationId": [
                546
            ],
            "offerExpiresAt": [
                11
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "__typename": [
                1
            ]
        },
        "EventWaitlistEntryStatus": {},
        "EventWaitlistEndReason": {},
        "EventWaitlistEntries": {
            "edges": [
                424
            ],
            "nodes": [
                420
            ],
            "pageInfo": [
                8
            ],
            "totalCount": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "EventWaitlistEntryEdge": {
            "cursor": [
                1
            ],
            "node": [
                420
            ],
            "__typename": [
                1
            ]
        },
        "Item": {
            "id": [
                546
            ],
            "name": [
                1
            ],
            "externalId": [
                1
            ],
            "description": [
                1
            ],
            "metadata": [
                23
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "organizationId": [
                546
            ],
            "categoryId": [
                546
            ],
            "__typename": [
                1
            ]
        },
        "Items": {
            "edges": [
                427
            ],
            "nodes": [
                425
            ],
            "pageInfo": [
                8
            ],
            "totalCount": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "ItemEdge": {
            "cursor": [
                1
            ],
            "node": [
                425
            ],
            "__typename": [
                1
            ]
        },
        "PlayerItem": {
            "id": [
                546
            ],
            "playerProfileId": [
                546
            ],
            "itemId": [
                546
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "metadata": [
                23
            ],
            "quantity": [
                81
            ],
            "__typename": [
                1
            ]
        },
        "PlayerItems": {
            "edges": [
                430
            ],
            "nodes": [
                428
            ],
            "pageInfo": [
                8
            ],
            "totalCount": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "PlayerItemEdge": {
            "cursor": [
                1
            ],
            "node": [
                428
            ],
            "__typename": [
                1
            ]
        },
        "ItemCategory": {
            "id": [
                546
            ],
            "name": [
                1
            ],
            "externalId": [
                1
            ],
            "description": [
                1
            ],
            "metadata": [
                23
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "organizationId": [
                546
            ],
            "__typename": [
                1
            ]
        },
        "ItemCategories": {
            "edges": [
                433
            ],
            "nodes": [
                431
            ],
            "pageInfo": [
                8
            ],
            "totalCount": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "ItemCategoryEdge": {
            "cursor": [
                1
            ],
            "node": [
                431
            ],
            "__typename": [
                1
            ]
        },
        "PlayerItemsTransferResult": {
            "from": [
                428
            ],
            "to": [
                428
            ],
            "__typename": [
                1
            ]
        },
        "JournalActor": {
            "type": [
                436
            ],
            "id": [
                546
            ],
            "context": [
                2
            ],
            "__typename": [
                1
            ]
        },
        "JournalActorType": {},
        "JournalResourceRef": {
            "type": [
                1
            ],
            "id": [
                546
            ],
            "__typename": [
                1
            ]
        },
        "JournalEntry": {
            "id": [
                546
            ],
            "category": [
                439
            ],
            "type": [
                1
            ],
            "severity": [
                440
            ],
            "actor": [
                435
            ],
            "primaryResource": [
                437
            ],
            "secondaryResources": [
                437
            ],
            "payload": [
                0
            ],
            "parentEntryId": [
                546
            ],
            "correlationId": [
                546
            ],
            "createdAt": [
                11
            ],
            "children": [
                441,
                {
                    "first": [
                        17
                    ],
                    "after": [
                        1
                    ]
                }
            ],
            "__typename": [
                1
            ]
        },
        "JournalCategory": {},
        "JournalSeverity": {},
        "JournalEntries": {
            "edges": [
                442
            ],
            "nodes": [
                438
            ],
            "pageInfo": [
                8
            ],
            "totalCount": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "JournalEntryEdge": {
            "cursor": [
                1
            ],
            "node": [
                438
            ],
            "__typename": [
                1
            ]
        },
        "AdminActorContext": {
            "_typename": [
                1
            ],
            "accountId": [
                546
            ],
            "accountUsername": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "PlayerActorContext": {
            "_typename": [
                1
            ],
            "playerProfileId": [
                546
            ],
            "accountId": [
                546
            ],
            "__typename": [
                1
            ]
        },
        "SystemActorContext": {
            "_typename": [
                1
            ],
            "source": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "MarketplaceModuleActorContext": {
            "_typename": [
                1
            ],
            "appId": [
                546
            ],
            "marketplaceAppId": [
                546
            ],
            "installationId": [
                546
            ],
            "appName": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "ApiClientActorContext": {
            "_typename": [
                1
            ],
            "clientId": [
                546
            ],
            "clientName": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "WebhookCallbackActorContext": {
            "_typename": [
                1
            ],
            "webhookId": [
                546
            ],
            "deliveryId": [
                546
            ],
            "__typename": [
                1
            ]
        },
        "SimulationActorContext": {
            "_typename": [
                1
            ],
            "validationJobId": [
                546
            ],
            "source": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "ModuleConfigProp": {
            "key": [
                1
            ],
            "value": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "PlatformModuleConfig": {
            "id": [
                546
            ],
            "platformId": [
                546
            ],
            "marketplaceAppId": [
                546
            ],
            "moduleName": [
                1
            ],
            "props": [
                450
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "__typename": [
                1
            ]
        },
        "ModuleTokenDto": {
            "appId": [
                546
            ],
            "marketplaceAppId": [
                546
            ],
            "moduleName": [
                1
            ],
            "displayName": [
                1
            ],
            "token": [
                1
            ],
            "cdnPath": [
                1
            ],
            "exportName": [
                1
            ],
            "version": [
                1
            ],
            "propsSchema": [
                114
            ],
            "events": [
                116
            ],
            "grantedPermissions": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "ExtensionTokenDto": {
            "token": [
                1
            ],
            "marketplaceAppId": [
                546
            ],
            "appId": [
                546
            ],
            "__typename": [
                1
            ]
        },
        "EntityMetafield": {
            "id": [
                546
            ],
            "organizationId": [
                546
            ],
            "appId": [
                546
            ],
            "namespace": [
                1
            ],
            "entityType": [
                1
            ],
            "entityId": [
                546
            ],
            "key": [
                1
            ],
            "value": [
                1
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "__typename": [
                1
            ]
        },
        "OrganizationModeration": {
            "blockedWords": [
                1
            ],
            "blockedSubstrings": [
                1
            ],
            "updatedAt": [
                11
            ],
            "__typename": [
                1
            ]
        },
        "ModerationCheckResult": {
            "key": [
                1
            ],
            "allowed": [
                4
            ],
            "__typename": [
                1
            ]
        },
        "ObjectMetadata": {
            "key": [
                1
            ],
            "value": [
                1
            ],
            "type": [
                458
            ],
            "visibility": [
                459
            ],
            "objectType": [
                460
            ],
            "objectId": [
                546
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "__typename": [
                1
            ]
        },
        "MetadataType": {},
        "MetadataVisibility": {},
        "ObjectType": {},
        "ObjectMetadataBatchResult": {
            "objectId": [
                546
            ],
            "entries": [
                457
            ],
            "__typename": [
                1
            ]
        },
        "CustomFieldOptionModel": {
            "label": [
                1
            ],
            "value": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "CustomFieldDefinitionModel": {
            "id": [
                546
            ],
            "objectType": [
                460
            ],
            "key": [
                1
            ],
            "name": [
                1
            ],
            "description": [
                1
            ],
            "type": [
                464
            ],
            "required": [
                4
            ],
            "unique": [
                4
            ],
            "order": [
                81
            ],
            "visibility": [
                20
            ],
            "editability": [
                21
            ],
            "options": [
                462
            ],
            "defaultValue": [
                1
            ],
            "validationRegex": [
                1
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "moderated": [
                4
            ],
            "__typename": [
                1
            ]
        },
        "CustomFieldType": {},
        "CustomFieldWithValueModel": {
            "definition": [
                463
            ],
            "value": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "CustomFieldValuesBatchResultModel": {
            "objectId": [
                546
            ],
            "fields": [
                465
            ],
            "__typename": [
                1
            ]
        },
        "PlatformCustomDomainData": {
            "domain": [
                1
            ],
            "configuration": [
                147
            ],
            "__typename": [
                1
            ]
        },
        "PlatformThemeSocialLinksModel": {
            "twitter": [
                1
            ],
            "discord": [
                1
            ],
            "twitch": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "PlatformThemeSectionConfigModel": {
            "name": [
                1
            ],
            "visible": [
                4
            ],
            "order": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "PlatformConfiguration": {
            "whitelabel": [
                4
            ],
            "__typename": [
                1
            ]
        },
        "Platform": {
            "id": [
                546
            ],
            "name": [
                1
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "configuration": [
                470
            ],
            "organizationId": [
                546
            ],
            "appId": [
                1
            ],
            "customDomains": [
                467
            ],
            "__typename": [
                1
            ]
        },
        "PlatformTemplate": {
            "id": [
                546
            ],
            "name": [
                1
            ],
            "description": [
                1
            ],
            "screenshotUrl": [
                155
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "ownerId": [
                546
            ],
            "organizationId": [
                546
            ],
            "public": [
                4
            ],
            "__typename": [
                1
            ]
        },
        "PresenceAnalytics": {
            "totalSessions": [
                81
            ],
            "authenticatedSessions": [
                81
            ],
            "anonymousSessions": [
                81
            ],
            "__typename": [
                1
            ]
        },
        "UserConnectionEvent": {
            "sessionId": [
                546
            ],
            "serverId": [
                546
            ],
            "playerId": [
                546
            ],
            "accountId": [
                546
            ],
            "organizationId": [
                546
            ],
            "__typename": [
                1
            ]
        },
        "UsersConnectedEvent": {
            "usersConnected": [
                474
            ],
            "__typename": [
                1
            ]
        },
        "UserDisconnectEvent": {
            "sessionId": [
                546
            ],
            "serverId": [
                546
            ],
            "playerId": [
                546
            ],
            "accountId": [
                546
            ],
            "organizationId": [
                546
            ],
            "__typename": [
                1
            ]
        },
        "UsersDisconnectedEvent": {
            "usersDisconnected": [
                476
            ],
            "__typename": [
                1
            ]
        },
        "PaymentUrlAndClientSecret": {
            "paymentUrl": [
                1
            ],
            "clientSecret": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "PlayerShopProductPurshase": {
            "id": [
                546
            ],
            "playerProfileId": [
                546
            ],
            "shopProductId": [
                546
            ],
            "quantity": [
                17
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "__typename": [
                1
            ]
        },
        "PlayerShopProductPurshasesDto": {
            "edges": [
                481
            ],
            "nodes": [
                479
            ],
            "pageInfo": [
                8
            ],
            "totalCount": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "PlayerShopProductPurshaseEdge": {
            "cursor": [
                1
            ],
            "node": [
                479
            ],
            "__typename": [
                1
            ]
        },
        "ShopCategory": {
            "id": [
                546
            ],
            "externalId": [
                1
            ],
            "name": [
                1
            ],
            "description": [
                1
            ],
            "metadata": [
                23
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "shopId": [
                546
            ],
            "__typename": [
                1
            ]
        },
        "ShopCategories": {
            "edges": [
                484
            ],
            "nodes": [
                482
            ],
            "pageInfo": [
                8
            ],
            "totalCount": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "ShopCategoryEdge": {
            "cursor": [
                1
            ],
            "node": [
                482
            ],
            "__typename": [
                1
            ]
        },
        "ShopProductConfiguration": {
            "minQuantity": [
                81
            ],
            "maxQuantity": [
                81
            ],
            "maxBoughtQuantity": [
                81
            ],
            "__typename": [
                1
            ]
        },
        "EntityQuantity": {
            "id": [
                546
            ],
            "quantity": [
                81
            ],
            "__typename": [
                1
            ]
        },
        "ShopItemQuantity": {
            "type": [
                488
            ],
            "id": [
                546
            ],
            "quantity": [
                81
            ],
            "__typename": [
                1
            ]
        },
        "ShopProductItemType": {},
        "ShopProduct": {
            "id": [
                546
            ],
            "name": [
                1
            ],
            "externalId": [
                1
            ],
            "description": [
                1
            ],
            "categoryId": [
                546
            ],
            "price": [
                17
            ],
            "configuration": [
                485
            ],
            "metadata": [
                23
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "visibleAt": [
                11
            ],
            "shopId": [
                546
            ],
            "currency": [
                408
            ],
            "items": [
                487
            ],
            "currencyPrices": [
                486
            ],
            "__typename": [
                1
            ]
        },
        "ShopProducts": {
            "edges": [
                491
            ],
            "nodes": [
                489
            ],
            "pageInfo": [
                8
            ],
            "totalCount": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "ShopProductEdge": {
            "cursor": [
                1
            ],
            "node": [
                489
            ],
            "__typename": [
                1
            ]
        },
        "Shop": {
            "id": [
                546
            ],
            "externalId": [
                1
            ],
            "name": [
                1
            ],
            "description": [
                1
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "organizationId": [
                546
            ],
            "metadata": [
                23
            ],
            "__typename": [
                1
            ]
        },
        "Shops": {
            "edges": [
                494
            ],
            "nodes": [
                492
            ],
            "pageInfo": [
                8
            ],
            "totalCount": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "ShopEdge": {
            "cursor": [
                1
            ],
            "node": [
                492
            ],
            "__typename": [
                1
            ]
        },
        "ShopProductItem": {
            "id": [
                546
            ],
            "currencyId": [
                546
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "type": [
                488
            ],
            "shopItemId": [
                546
            ],
            "itemId": [
                546
            ],
            "quantity": [
                81
            ],
            "__typename": [
                1
            ]
        },
        "ShopProductItems": {
            "edges": [
                497
            ],
            "nodes": [
                495
            ],
            "pageInfo": [
                8
            ],
            "totalCount": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "ShopProductItemEdge": {
            "cursor": [
                1
            ],
            "node": [
                495
            ],
            "__typename": [
                1
            ]
        },
        "SkillRatingConfiguration": {
            "updateLeaderboardId": [
                546
            ],
            "__typename": [
                1
            ]
        },
        "OrganizationSkillRatingsRegisterMatchPlayer": {
            "id": [
                546
            ],
            "newValue": [
                17
            ],
            "oldValue": [
                17
            ],
            "leaderboardPointsUpdate": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "OrganizationSkillRating": {
            "id": [
                546
            ],
            "name": [
                1
            ],
            "description": [
                1
            ],
            "type": [
                501
            ],
            "configuration": [
                498
            ],
            "organizationId": [
                546
            ],
            "createdAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "__typename": [
                1
            ]
        },
        "SkillRatingType": {},
        "LimitOverride": {
            "limit": [
                503
            ],
            "value": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "OrganizationLimitsType": {},
        "SubscriptionItem": {
            "id": [
                546
            ],
            "name": [
                1
            ],
            "description": [
                1
            ],
            "limitsOverride": [
                502
            ],
            "maxCount": [
                17
            ],
            "price": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "OrganizationSubscriptionItem": {
            "organizationId": [
                546
            ],
            "subscriptionItemId": [
                546
            ],
            "count": [
                17
            ],
            "createdAt": [
                11
            ],
            "endAt": [
                11
            ],
            "updatedAt": [
                11
            ],
            "subscriptionItem": [
                504
            ],
            "__typename": [
                1
            ]
        },
        "KeyMappingInput": {
            "path": [
                1
            ],
            "mappedTo": [
                1
            ],
            "private": [
                4
            ],
            "__typename": [
                1
            ]
        },
        "MappingConfigurationInput": {
            "mappings": [
                506
            ],
            "__typename": [
                1
            ]
        },
        "HeaderInput": {
            "name": [
                1
            ],
            "value": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "DataRetrievalConfigInput": {
            "url": [
                1
            ],
            "headers": [
                508
            ],
            "mappingConfiguration": [
                507
            ],
            "__typename": [
                1
            ]
        },
        "GroupPermissionInput": {
            "id": [
                1
            ],
            "resources": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "PropertyInput": {
            "property": [
                1
            ],
            "name": [
                1
            ],
            "type": [
                19
            ],
            "required": [
                4
            ],
            "order": [
                17
            ],
            "unique": [
                4
            ],
            "visibility": [
                20
            ],
            "editability": [
                21
            ],
            "__typename": [
                1
            ]
        },
        "PropertyValueInput": {
            "property": [
                1
            ],
            "value": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "MatchVariableInput": {
            "formulaName": [
                1
            ],
            "displayName": [
                1
            ],
            "displayIcon": [
                1
            ],
            "defaultValue": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "MatchConfigurationInput": {
            "variables": [
                513
            ],
            "scoreFormula": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "GameConfigurationInput": {
            "useMatchScoresAsGameScore": [
                4
            ],
            "teamsCount": [
                17
            ],
            "matchConfiguration": [
                514
            ],
            "__typename": [
                1
            ]
        },
        "VariableInput": {
            "name": [
                1
            ],
            "defaultValue": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "RoundConfigurationInput": {
            "game": [
                515
            ],
            "order": [
                17
            ],
            "name": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "GroupConfigurationInput": {
            "rounds": [
                517
            ],
            "name": [
                1
            ],
            "description": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "StepConfigurationInput": {
            "type": [
                31
            ],
            "__typename": [
                1
            ]
        },
        "NumberConditionInput": {
            "conditionType": [
                33
            ],
            "value": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "TeamNumericConditionInput": {
            "aggregationType": [
                35
            ],
            "propertySource": [
                36
            ],
            "propertySourceId": [
                546
            ],
            "conditionType": [
                33
            ],
            "value": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "StringConditionInput": {
            "conditionType": [
                38
            ],
            "value": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "ConditionInput": {
            "property": [
                1
            ],
            "numericCondition": [
                520
            ],
            "stringCondition": [
                522
            ],
            "propertyCondition": [
                40
            ],
            "__typename": [
                1
            ]
        },
        "PlayerFieldInput": {
            "propertySource": [
                36
            ],
            "propertySourceId": [
                546
            ],
            "property": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "PlayerConditionInput": {
            "propertySource": [
                36
            ],
            "propertySourceId": [
                546
            ],
            "condition": [
                523
            ],
            "errorMessage": [
                1
            ],
            "ruleDescription": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "TeamConditionInput": {
            "property": [
                1
            ],
            "stringCondition": [
                522
            ],
            "numericCondition": [
                521
            ],
            "propertyCondition": [
                40
            ],
            "errorMessage": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "RegistrationConditionsInput": {
            "teamConditions": [
                526
            ],
            "memberConditions": [
                525
            ],
            "__typename": [
                1
            ]
        },
        "TournamentConfigurationInput": {
            "type": [
                31
            ],
            "teamMinSize": [
                17
            ],
            "teamMaxSize": [
                17
            ],
            "teamsCount": [
                17
            ],
            "teamStatusAfterRegistration": [
                46
            ],
            "registrationConditions": [
                527
            ],
            "customFields": [
                511
            ],
            "__typename": [
                1
            ]
        },
        "EmailConfigurationInput": {
            "host": [
                1
            ],
            "port": [
                17
            ],
            "username": [
                1
            ],
            "password": [
                1
            ],
            "from": [
                1
            ],
            "fromName": [
                1
            ],
            "replyTo": [
                1
            ],
            "replyToName": [
                1
            ],
            "secure": [
                4
            ],
            "emailField": [
                524
            ],
            "__typename": [
                1
            ]
        },
        "PlatformCdnFilePageConfigInput": {
            "path": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "PlatformCdnFileConfigsInput": {
            "pageConfig": [
                530
            ],
            "__typename": [
                1
            ]
        },
        "UserGroupConfigurationInput": {
            "maxSize": [
                81
            ],
            "minSize": [
                81
            ],
            "nameMinLength": [
                81
            ],
            "nameMaxLength": [
                81
            ],
            "__typename": [
                1
            ]
        },
        "PositionInput": {
            "x": [
                17
            ],
            "y": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "EventVenueSeatConfigurationInput": {
            "size": [
                17
            ],
            "svgUrl": [
                1
            ],
            "position": [
                533
            ],
            "__typename": [
                1
            ]
        },
        "EventWaitlistConfigurationInput": {
            "enabled": [
                4
            ],
            "offerDurationSeconds": [
                81
            ],
            "sameDayOfferDurationSeconds": [
                81
            ],
            "maxQuantity": [
                81
            ],
            "__typename": [
                1
            ]
        },
        "EventSelfServiceConfigurationInput": {
            "allowCancel": [
                4
            ],
            "allowChange": [
                4
            ],
            "cutoffSeconds": [
                81
            ],
            "changeScope": [
                396
            ],
            "__typename": [
                1
            ]
        },
        "EventConfigurationInput": {
            "customFields": [
                511
            ],
            "groupConfiguration": [
                532
            ],
            "maxTicketsPerReservation": [
                17
            ],
            "reservationStatusAfterPayment": [
                398
            ],
            "reservationStatusAfterRegistration": [
                399
            ],
            "sessionDuration": [
                17
            ],
            "allowForNewSessionAfterTimeout": [
                4
            ],
            "seatAssignmentMode": [
                400
            ],
            "allowForMoreTicketsThanGroupMembers": [
                4
            ],
            "waitlist": [
                535
            ],
            "selfService": [
                536
            ],
            "__typename": [
                1
            ]
        },
        "EventTicketConfigurationConfigurationInput": {
            "customFields": [
                511
            ],
            "__typename": [
                1
            ]
        },
        "EventVenueSeatTypeConfigurationInput": {
            "nonce": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "EventVenueConfigurationInput": {
            "imageUrl": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "PlatformConfigurationInput": {
            "whitelabel": [
                4
            ],
            "__typename": [
                1
            ]
        },
        "ShopProductConfigurationInput": {
            "minQuantity": [
                81
            ],
            "maxQuantity": [
                81
            ],
            "maxBoughtQuantity": [
                81
            ],
            "__typename": [
                1
            ]
        },
        "EntityQuantityInput": {
            "id": [
                546
            ],
            "quantity": [
                81
            ],
            "__typename": [
                1
            ]
        },
        "ShopItemQuantityInput": {
            "type": [
                488
            ],
            "id": [
                546
            ],
            "quantity": [
                81
            ],
            "__typename": [
                1
            ]
        },
        "SkillRatingConfigurationInput": {
            "updateLeaderboardId": [
                546
            ],
            "__typename": [
                1
            ]
        },
        "ID": {},
        "Query": {
            "getMyAccount": [
                75
            ],
            "configuration": [
                179,
                {
                    "id": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "leaderboardCurrentPlayerRanking": [
                181,
                {
                    "input": [
                        548,
                        "LeaderboardGetPlayerRankingInput!"
                    ]
                }
            ],
            "leaderboards": [
                185,
                {
                    "page": [
                        58,
                        "PageInfo!"
                    ]
                }
            ],
            "leaderboard": [
                184,
                {
                    "id": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "currentLeaderboardSeason": [
                187,
                {
                    "leaderboardId": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "leaderboardSeasons": [
                188,
                {
                    "leaderboardId": [
                        546,
                        "ID!"
                    ],
                    "page": [
                        58,
                        "PageInfo!"
                    ]
                }
            ],
            "leaderboardSeason": [
                187,
                {
                    "id": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "leaderboardSeasonBuckets": [
                192,
                {
                    "seasonId": [
                        546,
                        "ID!"
                    ],
                    "page": [
                        58,
                        "PageInfo!"
                    ]
                }
            ],
            "leaderboardSeasonBucket": [
                190,
                {
                    "id": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "leaderboardSeasonBucketScores": [
                182,
                {
                    "leaderboardSeasonBucketId": [
                        546,
                        "ID!"
                    ],
                    "page": [
                        58,
                        "PageInfo!"
                    ]
                }
            ],
            "leaderboardFeeds": [
                222,
                {
                    "leaderboardId": [
                        546
                    ],
                    "tournamentId": [
                        546
                    ],
                    "page": [
                        58
                    ]
                }
            ],
            "organization": [
                69,
                {
                    "id": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "limitDefinitions": [
                64,
                {
                    "limits": [
                        1,
                        "[String!]"
                    ]
                }
            ],
            "organizationLimits": [
                66,
                {
                    "limits": [
                        503,
                        "[OrganizationLimitsType!]"
                    ]
                }
            ],
            "userOrganizations": [
                69
            ],
            "organizationGroup": [
                9,
                {
                    "id": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "organizationGroups": [
                15,
                {
                    "page": [
                        58,
                        "PageInfo!"
                    ]
                }
            ],
            "availablePermissions": [
                14
            ],
            "organizationMembers": [
                55,
                {
                    "page": [
                        58,
                        "PageInfo!"
                    ]
                }
            ],
            "identityProviders": [
                549
            ],
            "identityProvider": [
                239,
                {
                    "id": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "organizationApp": [
                232,
                {
                    "id": [
                        1,
                        "String!"
                    ]
                }
            ],
            "organizationApps": [
                233,
                {
                    "page": [
                        58,
                        "PageInfo!"
                    ]
                }
            ],
            "appReleasesByApp": [
                228,
                {
                    "appId": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "appRelease": [
                228,
                {
                    "id": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "webhookAvailableEvents": [
                52
            ],
            "webhooks": [
                246
            ],
            "webhook": [
                246,
                {
                    "id": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "organizationAttachedApps": [
                237,
                {
                    "page": [
                        58,
                        "PageInfo!"
                    ]
                }
            ],
            "availableRootIdentityProvider": [
                226,
                {
                    "id": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "getAvailableRootIdentityProviders": [
                226
            ],
            "emailTemplateConfigurations": [
                48
            ],
            "emailConfiguration": [
                50
            ],
            "emailTemplate": [
                86,
                {
                    "id": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "emailTemplates": [
                87,
                {
                    "page": [
                        58,
                        "PageInfo!"
                    ]
                }
            ],
            "searchPlayer": [
                72,
                {
                    "username": [
                        1,
                        "String!"
                    ]
                }
            ],
            "players": [
                73,
                {
                    "ids": [
                        546,
                        "[ID!]"
                    ],
                    "page": [
                        58,
                        "PageInfo!"
                    ],
                    "identityProviders": [
                        546,
                        "[ID!]"
                    ],
                    "identityProviderProperties": [
                        1,
                        "[String!]"
                    ],
                    "query": [
                        551
                    ]
                }
            ],
            "player": [
                72,
                {
                    "id": [
                        546
                    ],
                    "ownerId": [
                        546
                    ],
                    "customId": [
                        1
                    ]
                }
            ],
            "playerSkillRatings": [
                247,
                {
                    "playerId": [
                        546,
                        "ID!"
                    ],
                    "skillRatingIds": [
                        546,
                        "[ID!]"
                    ]
                }
            ],
            "playerMatchesHistory": [
                254,
                {
                    "page": [
                        58,
                        "PageInfo!"
                    ],
                    "playerId": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "tournament": [
                57,
                {
                    "id": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "tournaments": [
                267,
                {
                    "query": [
                        552,
                        "TournamentsQuery!"
                    ],
                    "page": [
                        58,
                        "PageInfo!"
                    ]
                }
            ],
            "tournamentSteps": [
                265,
                {
                    "tournamentId": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "tournamentStep": [
                265,
                {
                    "id": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "tournamentStepGeneratedShape": [
                278,
                {
                    "stepId": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "match": [
                252,
                {
                    "matchId": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "tournamentTeam": [
                261,
                {
                    "teamId": [
                        546,
                        "ID!"
                    ],
                    "memberStatus": [
                        258
                    ]
                }
            ],
            "tournamentTeams": [
                262,
                {
                    "tournamentId": [
                        546,
                        "ID!"
                    ],
                    "page": [
                        58,
                        "PageInfo!"
                    ],
                    "memberStatus": [
                        258
                    ],
                    "status": [
                        59
                    ],
                    "playerUsernameQuery": [
                        1
                    ],
                    "propertiesFilter": [
                        512,
                        "[PropertyValueInput!]"
                    ],
                    "playerPropertiesFilter": [
                        512,
                        "[PropertyValueInput!]"
                    ],
                    "playerIdentityProviderPropertiesFilter": [
                        557,
                        "[IdentityProviderPropertyInput!]"
                    ],
                    "playerProfileIds": [
                        546,
                        "[ID!]"
                    ]
                }
            ],
            "tournamentPlayers": [
                259,
                {
                    "page": [
                        58,
                        "PageInfo!"
                    ],
                    "tournamentId": [
                        546,
                        "ID!"
                    ],
                    "status": [
                        59
                    ],
                    "playerUsernameQuery": [
                        1
                    ],
                    "playerPropertiesFilter": [
                        512,
                        "[PropertyValueInput!]"
                    ],
                    "orderByProperty": [
                        558
                    ]
                }
            ],
            "tournamentTeamInvites": [
                259,
                {
                    "page": [
                        58,
                        "PageInfo!"
                    ],
                    "tournamentId": [
                        546
                    ],
                    "status": [
                        258
                    ]
                }
            ],
            "tournamentStepGroupRoundGameMatchScoresGetForStep": [
                283,
                {
                    "stepId": [
                        546,
                        "ID!"
                    ],
                    "page": [
                        58,
                        "PageInfo!"
                    ]
                }
            ],
            "tournamentAdmins": [
                285,
                {
                    "tournamentId": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "openPoolMatches": [
                356,
                {
                    "stepId": [
                        546,
                        "ID!"
                    ],
                    "filter": [
                        559
                    ],
                    "page": [
                        58
                    ]
                }
            ],
            "openPoolStandings": [
                358,
                {
                    "stepId": [
                        546,
                        "ID!"
                    ],
                    "groupId": [
                        546
                    ]
                }
            ],
            "stepRuleSet": [
                304,
                {
                    "tournamentStepId": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "presetScripts": [
                307
            ],
            "presetScript": [
                307,
                {
                    "id": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "builtinPresets": [
                308,
                {
                    "category": [
                        309
                    ]
                }
            ],
            "builtinPreset": [
                308,
                {
                    "id": [
                        1,
                        "String!"
                    ]
                }
            ],
            "validateScript": [
                317,
                {
                    "input": [
                        560,
                        "ValidateScriptInput!"
                    ]
                }
            ],
            "simulateScript": [
                320,
                {
                    "input": [
                        561,
                        "SimulateScriptInput!"
                    ]
                }
            ],
            "stepRuleSetValidationJob": [
                343,
                {
                    "jobId": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "stepRuleSetValidationJobs": [
                349,
                {
                    "stepRuleSetId": [
                        546,
                        "ID!"
                    ],
                    "page": [
                        58,
                        "PageInfo!"
                    ]
                }
            ],
            "stepRuleSetValidationEvents": [
                351,
                {
                    "jobId": [
                        546,
                        "ID!"
                    ],
                    "page": [
                        58,
                        "PageInfo!"
                    ],
                    "kindFilter": [
                        346,
                        "[ValidationEventKind!]"
                    ]
                }
            ],
            "platformFiles": [
                151,
                {
                    "type": [
                        152
                    ],
                    "platformId": [
                        546
                    ],
                    "templateId": [
                        546
                    ]
                }
            ],
            "platformFile": [
                151,
                {
                    "id": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "platforms": [
                471
            ],
            "platform": [
                471,
                {
                    "platformId": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "platformFindFromDomain": [
                471,
                {
                    "domain": [
                        1,
                        "String!"
                    ]
                }
            ],
            "platformCheckDomainAvailability": [
                4,
                {
                    "domain": [
                        155,
                        "URL!"
                    ]
                }
            ],
            "platformCustomDomains": [
                467,
                {
                    "platformId": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "platformTemplatesPublic": [
                472
            ],
            "platformTemplates": [
                472
            ],
            "platformTemplate": [
                472,
                {
                    "platformTemplateId": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "subscriptionItems": [
                504
            ],
            "organizationCurrentSubscriptionItems": [
                505
            ],
            "journalEntries": [
                441,
                {
                    "page": [
                        58
                    ],
                    "filters": [
                        567
                    ]
                }
            ],
            "journalEntry": [
                438,
                {
                    "id": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "organizationSkillRatings": [
                500
            ],
            "organizationSkillRating": [
                500,
                {
                    "id": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "event": [
                403,
                {
                    "id": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "events": [
                404,
                {
                    "page": [
                        58,
                        "PageInfo!"
                    ],
                    "query": [
                        568
                    ],
                    "eventIds": [
                        546,
                        "[ID!]"
                    ]
                }
            ],
            "eventTicketConfiguration": [
                407,
                {
                    "id": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "eventTicketConfigurations": [
                407,
                {
                    "eventId": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "eventReservationsMyReservations": [
                386,
                {
                    "page": [
                        58,
                        "PageInfo!"
                    ],
                    "status": [
                        384
                    ],
                    "groupStatus": [
                        369
                    ],
                    "eventIds": [
                        546,
                        "[ID!]"
                    ]
                }
            ],
            "eventReservation": [
                383,
                {
                    "reservationId": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "eventSeats": [
                392,
                {
                    "eventId": [
                        546,
                        "ID!"
                    ],
                    "page": [
                        58,
                        "PageInfo!"
                    ],
                    "eventVenueId": [
                        546
                    ],
                    "reservationIds": [
                        546,
                        "[ID!]"
                    ]
                }
            ],
            "eventReservations": [
                386,
                {
                    "eventId": [
                        546,
                        "ID!"
                    ],
                    "page": [
                        58,
                        "PageInfo!"
                    ],
                    "query": [
                        572,
                        "EventReservationsQueryInput!"
                    ]
                }
            ],
            "eventVenues": [
                418,
                {
                    "page": [
                        58,
                        "PageInfo!"
                    ]
                }
            ],
            "eventVenue": [
                417,
                {
                    "id": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "eventVenueSeats": [
                378,
                {
                    "venueId": [
                        546,
                        "ID!"
                    ],
                    "page": [
                        58,
                        "PageInfo!"
                    ],
                    "seatTypeId": [
                        546
                    ]
                }
            ],
            "eventVenueSeatTypes": [
                414,
                {
                    "venueId": [
                        546,
                        "ID!"
                    ],
                    "page": [
                        58,
                        "PageInfo!"
                    ]
                }
            ],
            "eventSlots": [
                407,
                {
                    "filter": [
                        574,
                        "EventSlotsFilter!"
                    ]
                }
            ],
            "myWaitlistEntries": [
                420,
                {
                    "eventIds": [
                        546,
                        "[ID!]"
                    ],
                    "activeOnly": [
                        4
                    ]
                }
            ],
            "eventWaitlistEntries": [
                423,
                {
                    "eventId": [
                        546,
                        "ID!"
                    ],
                    "ticketConfigurationId": [
                        546
                    ],
                    "statuses": [
                        421,
                        "[EventWaitlistEntryStatus!]"
                    ],
                    "page": [
                        58,
                        "PageInfo!"
                    ]
                }
            ],
            "organizationPaymentCollectionConfiguration": [
                256
            ],
            "userGroupMembers": [
                372,
                {
                    "groupIds": [
                        546,
                        "[ID!]!"
                    ],
                    "page": [
                        58,
                        "PageInfo!"
                    ],
                    "status": [
                        367
                    ]
                }
            ],
            "userGroups": [
                370,
                {
                    "query": [
                        575,
                        "UserGroupsQueryInput!"
                    ],
                    "page": [
                        58,
                        "PageInfo!"
                    ]
                }
            ],
            "userGroupMyMemberships": [
                372,
                {
                    "page": [
                        58,
                        "PageInfo!"
                    ],
                    "status": [
                        367
                    ],
                    "entityType": [
                        1
                    ],
                    "entityId": [
                        546
                    ]
                }
            ],
            "presenceAnalytics": [
                473
            ],
            "shops": [
                493,
                {
                    "page": [
                        58
                    ],
                    "filter": [
                        576
                    ]
                }
            ],
            "shopCategories": [
                483,
                {
                    "page": [
                        58
                    ],
                    "filter": [
                        577
                    ]
                }
            ],
            "playerShopProductPurshases": [
                480,
                {
                    "page": [
                        58
                    ],
                    "filter": [
                        578
                    ]
                }
            ],
            "shopProducts": [
                490,
                {
                    "shopId": [
                        546,
                        "ID!"
                    ],
                    "page": [
                        58
                    ],
                    "filter": [
                        579
                    ]
                }
            ],
            "shopProductItems": [
                496,
                {
                    "shopProductId": [
                        546,
                        "ID!"
                    ],
                    "page": [
                        58
                    ]
                }
            ],
            "items": [
                426,
                {
                    "page": [
                        58
                    ],
                    "filter": [
                        580
                    ]
                }
            ],
            "playerItems": [
                429,
                {
                    "page": [
                        58
                    ],
                    "filter": [
                        581
                    ]
                }
            ],
            "itemCategories": [
                432,
                {
                    "page": [
                        58
                    ],
                    "filter": [
                        582
                    ]
                }
            ],
            "currencies": [
                360,
                {
                    "page": [
                        58
                    ],
                    "filter": [
                        583
                    ]
                }
            ],
            "playerCurrencies": [
                363,
                {
                    "page": [
                        58
                    ],
                    "filter": [
                        584
                    ]
                }
            ],
            "marketplaceApps": [
                167,
                {
                    "page": [
                        58
                    ],
                    "filter": [
                        585
                    ]
                }
            ],
            "marketplaceApp": [
                164,
                {
                    "id": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "myMarketplaceInstallations": [
                174,
                {
                    "page": [
                        58
                    ]
                }
            ],
            "appReleases": [
                160,
                {
                    "marketplaceAppId": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "moduleTokensForPlatform": [
                452,
                {
                    "platformId": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "extensionToken": [
                453,
                {
                    "installationId": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "platformModuleConfigs": [
                451,
                {
                    "platformId": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "entityMetafields": [
                454,
                {
                    "entityType": [
                        1,
                        "String!"
                    ],
                    "entityId": [
                        546,
                        "ID!"
                    ],
                    "filter": [
                        586
                    ]
                }
            ],
            "allowedObjectTypes": [
                460
            ],
            "objectMetadata": [
                457,
                {
                    "objectType": [
                        460,
                        "ObjectType!"
                    ],
                    "objectId": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "objectMetadataBatch": [
                461,
                {
                    "objectType": [
                        460,
                        "ObjectType!"
                    ],
                    "objectIds": [
                        546,
                        "[ID!]!"
                    ]
                }
            ],
            "customFieldDefinitions": [
                463,
                {
                    "objectType": [
                        460,
                        "ObjectType!"
                    ]
                }
            ],
            "customFieldValues": [
                465,
                {
                    "objectType": [
                        460,
                        "ObjectType!"
                    ],
                    "objectId": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "customFieldValuesBatch": [
                466,
                {
                    "objectType": [
                        460,
                        "ObjectType!"
                    ],
                    "objectIds": [
                        546,
                        "[ID!]!"
                    ]
                }
            ],
            "guestMe": [
                94
            ],
            "guestConfiguration": [
                100
            ],
            "guestLinkResolve": [
                95,
                {
                    "token": [
                        1,
                        "String!"
                    ]
                }
            ],
            "appInstallationPublicConfig": [
                84,
                {
                    "appSlug": [
                        1,
                        "String!"
                    ]
                }
            ],
            "appInstallationConfig": [
                84,
                {
                    "appSlug": [
                        1,
                        "String!"
                    ]
                }
            ],
            "appFunctionRead": [
                82,
                {
                    "input": [
                        587,
                        "AppFunctionCallInput!"
                    ]
                }
            ],
            "permissionDefinitions": [
                111
            ],
            "hasPermissions": [
                4,
                {
                    "checks": [
                        588,
                        "[PermissionCheckInput!]!"
                    ]
                }
            ],
            "registrationSeries": [
                269,
                {
                    "id": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "registrationSeriesList": [
                271,
                {
                    "page": [
                        58,
                        "PageInfo!"
                    ]
                }
            ],
            "myActiveRegistrations": [
                273,
                {
                    "seriesId": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "registrationSeriesPlayerEntries": [
                273,
                {
                    "seriesId": [
                        546,
                        "ID!"
                    ],
                    "playerId": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "organizationModeration": [
                455
            ],
            "moderationCheck": [
                456,
                {
                    "inputs": [
                        589,
                        "[ModerationCheckInput!]!"
                    ]
                }
            ],
            "__typename": [
                1
            ]
        },
        "LeaderboardGetPlayerRankingInput": {
            "leaderboardId": [
                546
            ],
            "playerId": [
                546
            ],
            "seasonId": [
                546
            ],
            "__typename": [
                1
            ]
        },
        "OrganizationIdentityProviderInfo": {
            "on_OrganizationIdentityProvider": [
                239
            ],
            "on_PublicOrganizationIdentityProviderV2": [
                550
            ],
            "__typename": [
                1
            ]
        },
        "PublicOrganizationIdentityProviderV2": {
            "requiredForPlayerValidation": [
                4
            ],
            "allowLogin": [
                4
            ],
            "description": [
                1
            ],
            "icon": [
                1
            ],
            "id": [
                546
            ],
            "name": [
                1
            ],
            "organizationId": [
                546
            ],
            "redirectUrl": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "QueryPlayersInput": {
            "anonymous": [
                4
            ],
            "__typename": [
                1
            ]
        },
        "TournamentsQuery": {
            "orderBy": [
                553
            ],
            "orderDirection": [
                554
            ],
            "status": [
                555
            ],
            "showNotVisible": [
                4
            ],
            "filterByPlayers": [
                556
            ],
            "__typename": [
                1
            ]
        },
        "TournamentsQueryOrderBy": {},
        "OrderDirection": {},
        "TournamentsQueryStatus": {},
        "TournamentsQueryPlayerIdWithTeamStatus": {
            "playerId": [
                546
            ],
            "teamStatus": [
                59
            ],
            "memberStatus": [
                258
            ],
            "__typename": [
                1
            ]
        },
        "IdentityProviderPropertyInput": {
            "identityProviderId": [
                546
            ],
            "property": [
                1
            ],
            "value": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "OrderByProperty": {
            "property": [
                1
            ],
            "order": [
                554
            ],
            "__typename": [
                1
            ]
        },
        "OpenPoolMatchesFilter": {
            "statuses": [
                253
            ],
            "teamId": [
                546
            ],
            "groupId": [
                546
            ],
            "__typename": [
                1
            ]
        },
        "ValidateScriptInput": {
            "script": [
                1
            ],
            "context": [
                322
            ],
            "__typename": [
                1
            ]
        },
        "SimulateScriptInput": {
            "script": [
                1
            ],
            "context": [
                322
            ],
            "overrides": [
                562
            ],
            "stepId": [
                546
            ],
            "__typename": [
                1
            ]
        },
        "SimulationContextOverridesInput": {
            "teamCount": [
                81
            ],
            "bestOf": [
                81
            ],
            "teams": [
                563
            ],
            "presetParameters": [
                565
            ],
            "__typename": [
                1
            ]
        },
        "SimulationTeamOverrideInput": {
            "position": [
                81
            ],
            "id": [
                1
            ],
            "metadata": [
                564
            ],
            "customFields": [
                564
            ],
            "rank": [
                81
            ],
            "status": [
                204
            ],
            "__typename": [
                1
            ]
        },
        "SimulationKeyValueInput": {
            "key": [
                1
            ],
            "value": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "SimulationPresetParameterInput": {
            "name": [
                1
            ],
            "type": [
                566
            ],
            "stringValue": [
                1
            ],
            "numberValue": [
                17
            ],
            "booleanValue": [
                4
            ],
            "__typename": [
                1
            ]
        },
        "SimulationPresetParameterValueType": {},
        "JournalFiltersInput": {
            "categories": [
                439
            ],
            "types": [
                1
            ],
            "typePrefix": [
                1
            ],
            "actorType": [
                436
            ],
            "actorId": [
                546
            ],
            "primaryResourceType": [
                1
            ],
            "primaryResourceId": [
                546
            ],
            "severity": [
                440
            ],
            "rootOnly": [
                4
            ],
            "parentEntryId": [
                546
            ],
            "correlationId": [
                546
            ],
            "createdAfter": [
                11
            ],
            "createdBefore": [
                11
            ],
            "includeSimulations": [
                4
            ],
            "__typename": [
                1
            ]
        },
        "EventsQuery": {
            "orderBy": [
                569
            ],
            "orderDirection": [
                554
            ],
            "status": [
                570
            ],
            "showNotVisible": [
                4
            ],
            "filterByPlayers": [
                571
            ],
            "venueIds": [
                546
            ],
            "from": [
                11
            ],
            "to": [
                11
            ],
            "tournamentId": [
                546
            ],
            "registrationSeriesId": [
                546
            ],
            "__typename": [
                1
            ]
        },
        "EventsQueryOrderBy": {},
        "EventsQueryStatus": {},
        "EventsQueryPlayerIdWithTeamStatusInput": {
            "playerId": [
                546
            ],
            "reservationStatus": [
                384
            ],
            "memberStatus": [
                367
            ],
            "__typename": [
                1
            ]
        },
        "EventReservationsQueryInput": {
            "filterByRegistrationStatus": [
                384
            ],
            "retrieveOnlyGroupMembersWithStatus": [
                367
            ],
            "filterByPlayerUsernameQuery": [
                1
            ],
            "filterByReservationProperties": [
                512
            ],
            "filterByPlayerProperties": [
                512
            ],
            "filterByPlayerIdentityProviderProperties": [
                557
            ],
            "filterByPlayers": [
                573
            ],
            "filterByGroupStatus": [
                369
            ],
            "__typename": [
                1
            ]
        },
        "EventReservationsQueryPlayerIdWithGroupStatusInput": {
            "playerId": [
                546
            ],
            "memberStatus": [
                367
            ],
            "__typename": [
                1
            ]
        },
        "EventSlotsFilter": {
            "eventIds": [
                546
            ],
            "venueIds": [
                546
            ],
            "from": [
                11
            ],
            "to": [
                11
            ],
            "onlyReservable": [
                4
            ],
            "__typename": [
                1
            ]
        },
        "UserGroupsQueryInput": {
            "ids": [
                546
            ],
            "__typename": [
                1
            ]
        },
        "ShopsFilterInput": {
            "ids": [
                546
            ],
            "externalIds": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "ShopCategoriesFilterInput": {
            "ids": [
                546
            ],
            "externalIds": [
                1
            ],
            "shopIds": [
                546
            ],
            "__typename": [
                1
            ]
        },
        "PlayerShopProductPurshasesFilterInput": {
            "shopProductIds": [
                546
            ],
            "playerProfileIds": [
                546
            ],
            "shopIds": [
                546
            ],
            "ids": [
                546
            ],
            "__typename": [
                1
            ]
        },
        "ShopProductsFilterInput": {
            "categoryIds": [
                546
            ],
            "ids": [
                546
            ],
            "externalIds": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "ItemsFilterInput": {
            "categoryIds": [
                546
            ],
            "ids": [
                546
            ],
            "externalIds": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "PlayerItemsFilterInput": {
            "itemIds": [
                546
            ],
            "playerProfileIds": [
                546
            ],
            "__typename": [
                1
            ]
        },
        "ItemCategoriesFilterInput": {
            "ids": [
                546
            ],
            "externalIds": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "CurrenciesFilterInput": {
            "ids": [
                546
            ],
            "externalIds": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "PlayerCurrenciesFilterInput": {
            "currencyIds": [
                546
            ],
            "playerProfileIds": [
                546
            ],
            "__typename": [
                1
            ]
        },
        "MarketplaceAppsFilterInput": {
            "status": [
                165
            ],
            "search": [
                1
            ],
            "categories": [
                1
            ],
            "ownedByMe": [
                4
            ],
            "hasModules": [
                4
            ],
            "__typename": [
                1
            ]
        },
        "EntityMetafieldsFilterInput": {
            "namespace": [
                1
            ],
            "appId": [
                546
            ],
            "__typename": [
                1
            ]
        },
        "AppFunctionCallInput": {
            "appSlug": [
                1
            ],
            "function": [
                1
            ],
            "payload": [
                1
            ],
            "idempotencyKey": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "PermissionCheckInput": {
            "permission": [
                1
            ],
            "resource": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "ModerationCheckInput": {
            "key": [
                1
            ],
            "value": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "Mutation": {
            "deleteAccount": [
                4,
                {
                    "id": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "accountIdentityGenerateAccessToken": [
                1,
                {
                    "identityProviderId": [
                        546,
                        "ID!"
                    ],
                    "accountId": [
                        546
                    ]
                }
            ],
            "accountIdentityRefresh": [
                71,
                {
                    "identityProviderId": [
                        546,
                        "ID!"
                    ],
                    "accountId": [
                        546
                    ]
                }
            ],
            "attachOrUpdateIdentityToAccount": [
                71,
                {
                    "identityProviderId": [
                        546,
                        "ID!"
                    ],
                    "token": [
                        1,
                        "String!"
                    ]
                }
            ],
            "generateIdentityLinkUrl": [
                77,
                {
                    "identityProviderId": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "deleteAccountIdentity": [
                4,
                {
                    "identityProviderId": [
                        546,
                        "ID!"
                    ],
                    "accountId": [
                        546
                    ]
                }
            ],
            "updateConfiguration": [
                179,
                {
                    "id": [
                        546,
                        "ID!"
                    ],
                    "input": [
                        591,
                        "CreateConfigurationInput!"
                    ]
                }
            ],
            "deleteConfiguration": [
                4,
                {
                    "id": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "leaderboardRegisterPlayerScore": [
                181,
                {
                    "input": [
                        592,
                        "LeaderboardRegisterPlayerScoreInput!"
                    ]
                }
            ],
            "createLeaderboard": [
                184,
                {
                    "input": [
                        595,
                        "CreateLeaderboardInput!"
                    ]
                }
            ],
            "updateLeaderboard": [
                184,
                {
                    "id": [
                        546,
                        "ID!"
                    ],
                    "input": [
                        596,
                        "UpdateLeaderboardInput!"
                    ]
                }
            ],
            "deleteLeaderboard": [
                597,
                {
                    "id": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "createLeaderboardSeason": [
                187,
                {
                    "leaderboardId": [
                        546,
                        "ID!"
                    ],
                    "input": [
                        598,
                        "CreateLeaderboardSeasonInput!"
                    ]
                }
            ],
            "updateLeaderboardSeason": [
                187,
                {
                    "id": [
                        546,
                        "ID!"
                    ],
                    "input": [
                        599,
                        "UpdateLeaderboardSeasonInput!"
                    ]
                }
            ],
            "deleteLeaderboardSeason": [
                597,
                {
                    "id": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "createLeaderboardSeasonBucket": [
                190,
                {
                    "seasonId": [
                        546,
                        "ID!"
                    ],
                    "input": [
                        600,
                        "CreateLeaderboardSeasonBucketInput!"
                    ]
                }
            ],
            "updateLeaderboardSeasonBucket": [
                190,
                {
                    "id": [
                        546,
                        "ID!"
                    ],
                    "input": [
                        601,
                        "UpdateLeaderboardSeasonBucketInput!"
                    ]
                }
            ],
            "deleteLeaderboardSeasonBucket": [
                597,
                {
                    "id": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "createLeaderboardFeed": [
                221,
                {
                    "input": [
                        602,
                        "CreateLeaderboardFeedInput!"
                    ]
                }
            ],
            "updateLeaderboardFeed": [
                221,
                {
                    "id": [
                        546,
                        "ID!"
                    ],
                    "input": [
                        603,
                        "UpdateLeaderboardFeedInput!"
                    ]
                }
            ],
            "deleteLeaderboardFeed": [
                4,
                {
                    "id": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "reconcileLeaderboardFeed": [
                224,
                {
                    "id": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "updateOrganization": [
                69,
                {
                    "organization": [
                        604,
                        "UpdateOrganizationInput!"
                    ]
                }
            ],
            "createOrganization": [
                69,
                {
                    "organization": [
                        606,
                        "CreateOrganizationInput!"
                    ]
                }
            ],
            "createOrganizationGroup": [
                9,
                {
                    "input": [
                        607,
                        "CreateOrganizationGroupInput!"
                    ]
                }
            ],
            "updateOrganizationGroup": [
                9,
                {
                    "id": [
                        546,
                        "ID!"
                    ],
                    "input": [
                        607,
                        "CreateOrganizationGroupInput!"
                    ]
                }
            ],
            "deleteOrganizationGroup": [
                4,
                {
                    "id": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "setOrganizationMembership": [
                54,
                {
                    "input": [
                        608,
                        "SetOrganizationMembershipInput!"
                    ]
                }
            ],
            "deleteOrganizationMembership": [
                4,
                {
                    "input": [
                        609,
                        "DeleteOrganizationMembershipInput!"
                    ]
                }
            ],
            "createIdentityProvider": [
                239,
                {
                    "input": [
                        610,
                        "CreateOrganizationIdentityProvider!"
                    ]
                }
            ],
            "updateIdentityProvider": [
                239,
                {
                    "providerId": [
                        546,
                        "ID!"
                    ],
                    "input": [
                        613,
                        "UpdateOrganizationIdentityProvider!"
                    ]
                }
            ],
            "deleteIdentityProvider": [
                4,
                {
                    "id": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "createOrganizationApp": [
                232,
                {
                    "input": [
                        614,
                        "CreateOrganizationAppInput!"
                    ]
                }
            ],
            "resetOrganizationAppSecret": [
                1,
                {
                    "id": [
                        1,
                        "String!"
                    ]
                }
            ],
            "updateOrganizationApp": [
                232,
                {
                    "id": [
                        1,
                        "String!"
                    ],
                    "input": [
                        615,
                        "UpdateOrganizationAppInput!"
                    ]
                }
            ],
            "deleteOrganizationApp": [
                4,
                {
                    "id": [
                        1,
                        "String!"
                    ]
                }
            ],
            "updateOrganizationAppManifest": [
                232,
                {
                    "id": [
                        1,
                        "String!"
                    ],
                    "manifest": [
                        616,
                        "AppManifestInput!"
                    ]
                }
            ],
            "regenerateAppWebhookSecret": [
                235,
                {
                    "id": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "createAppRelease": [
                228,
                {
                    "appId": [
                        546,
                        "ID!"
                    ],
                    "input": [
                        636,
                        "CreateAppReleaseInput!"
                    ]
                }
            ],
            "createWebhook": [
                246,
                {
                    "input": [
                        637,
                        "CreateWebhookInput!"
                    ]
                }
            ],
            "updateWebhook": [
                246,
                {
                    "id": [
                        546,
                        "ID!"
                    ],
                    "input": [
                        638,
                        "UpdateWebhookInput!"
                    ]
                }
            ],
            "deleteWebhook": [
                246,
                {
                    "id": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "regenerateWebhookSecret": [
                246,
                {
                    "id": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "setOrganizationAttachedApp": [
                236,
                {
                    "input": [
                        639,
                        "SetOrganizationAttachedAppInput!"
                    ]
                }
            ],
            "deleteOrganizationAttachedApp": [
                4,
                {
                    "input": [
                        640,
                        "DeleteOrganizationAttachedAppInput!"
                    ]
                }
            ],
            "emailSend": [
                4,
                {
                    "fromTemplate": [
                        641
                    ],
                    "fromCustom": [
                        642
                    ]
                }
            ],
            "emailConfigurationUpdate": [
                50,
                {
                    "input": [
                        529,
                        "EmailConfigurationInput!"
                    ]
                }
            ],
            "emailTemplateCreate": [
                86,
                {
                    "input": [
                        643,
                        "EmailTemplateCreateInput!"
                    ]
                }
            ],
            "emailTemplateUpdate": [
                86,
                {
                    "id": [
                        546,
                        "ID!"
                    ],
                    "input": [
                        644,
                        "EmailTemplateUpdateInput!"
                    ]
                }
            ],
            "emailTemplateDelete": [
                86,
                {
                    "id": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "createPlayer": [
                72,
                {
                    "input": [
                        645,
                        "CreatePlayerInput!"
                    ]
                }
            ],
            "updatePlayer": [
                72,
                {
                    "input": [
                        647,
                        "UpdatePlayerInput!"
                    ],
                    "id": [
                        546
                    ],
                    "customId": [
                        1
                    ]
                }
            ],
            "createOrUpdateMyPlayerProfile": [
                72,
                {
                    "input": [
                        648,
                        "UpdateMePlayerInput!"
                    ]
                }
            ],
            "deletePlayer": [
                4,
                {
                    "id": [
                        546
                    ],
                    "customId": [
                        546
                    ]
                }
            ],
            "createTournament": [
                57,
                {
                    "input": [
                        649,
                        "CreateTournamentInput!"
                    ]
                }
            ],
            "updateTournament": [
                57,
                {
                    "input": [
                        652,
                        "UpdateTournamentInput!"
                    ],
                    "id": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "deleteTournament": [
                4,
                {
                    "id": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "startTournamentStep": [
                4,
                {
                    "stepId": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "createTournamentStep": [
                265,
                {
                    "tournamentId": [
                        546,
                        "ID!"
                    ],
                    "configuration": [
                        519
                    ],
                    "step": [
                        653,
                        "CreateTournamentStepInput!"
                    ]
                }
            ],
            "updateTournamentStep": [
                265,
                {
                    "stepId": [
                        546,
                        "ID!"
                    ],
                    "configuration": [
                        519
                    ],
                    "step": [
                        653,
                        "CreateTournamentStepInput!"
                    ]
                }
            ],
            "deleteTournamentStep": [
                4,
                {
                    "stepId": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "generateTournamentStep": [
                4,
                {
                    "stepId": [
                        546,
                        "ID!"
                    ],
                    "teamsCount": [
                        81
                    ]
                }
            ],
            "seedTournamentStep": [
                265,
                {
                    "input": [
                        654
                    ],
                    "legacyInput": [
                        656
                    ]
                }
            ],
            "updateSeedingOrder": [
                265,
                {
                    "stepId": [
                        546,
                        "ID!"
                    ],
                    "orderedTeamIds": [
                        546,
                        "[ID!]!"
                    ]
                }
            ],
            "updateSeedingPins": [
                265,
                {
                    "stepId": [
                        546,
                        "ID!"
                    ],
                    "pins": [
                        655,
                        "[SeedingPinInput!]!"
                    ]
                }
            ],
            "withdrawTeamFromStep": [
                265,
                {
                    "stepId": [
                        546,
                        "ID!"
                    ],
                    "teamId": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "reseedStep": [
                265,
                {
                    "stepId": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "restartTournamentStep": [
                4,
                {
                    "stepId": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "resetTournamentStepSeeding": [
                4,
                {
                    "stepId": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "resetTournamentStep": [
                4,
                {
                    "stepId": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "updateMatchScores": [
                252,
                {
                    "matchId": [
                        546,
                        "ID!"
                    ],
                    "input": [
                        662,
                        "[UpdateMatchScoreInput!]!"
                    ]
                }
            ],
            "registerCustomTournamentTeams": [
                261,
                {
                    "tournamentId": [
                        546,
                        "ID!"
                    ],
                    "input": [
                        664,
                        "RegisterCustomTeamsInput!"
                    ]
                }
            ],
            "registerTournamentTeam": [
                261,
                {
                    "tournamentId": [
                        546,
                        "ID!"
                    ],
                    "input": [
                        667,
                        "RegisterTournamentTeamInput!"
                    ]
                }
            ],
            "updateTournamentTeam": [
                261,
                {
                    "input": [
                        668,
                        "UpdateTournamentTeamInput!"
                    ],
                    "tournamentId": [
                        546
                    ],
                    "teamId": [
                        546
                    ]
                }
            ],
            "deleteTournamentTeam": [
                4,
                {
                    "tournamentId": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "deleteAnyTournamentTeam": [
                4,
                {
                    "teamId": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "confirmTournamentTeam": [
                261,
                {
                    "teamId": [
                        546,
                        "ID!"
                    ],
                    "confirm": [
                        4,
                        "Boolean!"
                    ]
                }
            ],
            "confirmTournamentAttendance": [
                261,
                {
                    "tournamentId": [
                        546,
                        "ID!"
                    ],
                    "attendance": [
                        4,
                        "Boolean!"
                    ]
                }
            ],
            "updateTournamentTeamStatus": [
                261,
                {
                    "tournamentTeamId": [
                        546,
                        "ID!"
                    ],
                    "status": [
                        59,
                        "TournamentTeamStatus!"
                    ]
                }
            ],
            "inviteTournamentTeamMember": [
                4,
                {
                    "tournamentId": [
                        546,
                        "ID!"
                    ],
                    "playerId": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "answerToTournamentTeamInvite": [
                4,
                {
                    "teamId": [
                        546,
                        "ID!"
                    ],
                    "accept": [
                        4,
                        "Boolean!"
                    ]
                }
            ],
            "deleteTournamentTeamInvite": [
                4,
                {
                    "teamId": [
                        546,
                        "ID!"
                    ],
                    "playerId": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "tournamentAdminUpsert": [
                285,
                {
                    "input": [
                        669,
                        "TournamentAdminUpsertInput!"
                    ]
                }
            ],
            "tournamentAdminDelete": [
                4,
                {
                    "input": [
                        670,
                        "TournamentAdminDeleteInput!"
                    ]
                }
            ],
            "openPoolCreateMatch": [
                355,
                {
                    "input": [
                        671,
                        "OpenPoolCreateMatchInput!"
                    ]
                }
            ],
            "openPoolAddTeams": [
                358,
                {
                    "stepId": [
                        546,
                        "ID!"
                    ],
                    "teamIds": [
                        546,
                        "[ID!]!"
                    ],
                    "groupId": [
                        546
                    ]
                }
            ],
            "openPoolCorrectMatch": [
                355,
                {
                    "matchId": [
                        546,
                        "ID!"
                    ],
                    "input": [
                        662,
                        "[UpdateMatchScoreInput!]!"
                    ]
                }
            ],
            "openPoolCancelMatch": [
                4,
                {
                    "matchId": [
                        546,
                        "ID!"
                    ],
                    "reason": [
                        1
                    ]
                }
            ],
            "openPoolClose": [
                265,
                {
                    "stepId": [
                        546,
                        "ID!"
                    ],
                    "cancelPendingMatches": [
                        4,
                        "Boolean!"
                    ]
                }
            ],
            "openPoolReopen": [
                265,
                {
                    "stepId": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "tournamentTeamMemberAdd": [
                261,
                {
                    "input": [
                        672,
                        "TournamentTeamMemberAddInput!"
                    ]
                }
            ],
            "tournamentTeamMemberRemove": [
                261,
                {
                    "teamId": [
                        546,
                        "ID!"
                    ],
                    "playerId": [
                        546,
                        "ID!"
                    ],
                    "newManagerId": [
                        546
                    ]
                }
            ],
            "createStepRuleSet": [
                304,
                {
                    "tournamentStepId": [
                        546,
                        "ID!"
                    ],
                    "input": [
                        673,
                        "CreateStepRuleSetInput!"
                    ]
                }
            ],
            "applyPresetScript": [
                304,
                {
                    "presetScriptId": [
                        546,
                        "ID!"
                    ],
                    "tournamentStepId": [
                        546,
                        "ID!"
                    ],
                    "parameters": [
                        1
                    ]
                }
            ],
            "applyBuiltinPreset": [
                304,
                {
                    "builtinPresetId": [
                        1,
                        "String!"
                    ],
                    "tournamentStepId": [
                        546,
                        "ID!"
                    ],
                    "parameters": [
                        1
                    ]
                }
            ],
            "duplicateBuiltinPreset": [
                307,
                {
                    "builtinPresetId": [
                        1,
                        "String!"
                    ],
                    "name": [
                        1
                    ]
                }
            ],
            "createPresetScript": [
                307,
                {
                    "input": [
                        684,
                        "CreatePresetScriptInput!"
                    ]
                }
            ],
            "updatePresetScript": [
                307,
                {
                    "id": [
                        546,
                        "ID!"
                    ],
                    "input": [
                        686,
                        "UpdatePresetScriptInput!"
                    ]
                }
            ],
            "deletePresetScript": [
                4,
                {
                    "id": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "setStepWinners": [
                265,
                {
                    "stepId": [
                        546,
                        "ID!"
                    ],
                    "teamIds": [
                        546,
                        "[ID!]!"
                    ]
                }
            ],
            "setTournamentWinners": [
                57,
                {
                    "tournamentId": [
                        546,
                        "ID!"
                    ],
                    "teamIds": [
                        546,
                        "[ID!]!"
                    ]
                }
            ],
            "setStepTeamStatus": [
                4,
                {
                    "stepId": [
                        546,
                        "ID!"
                    ],
                    "teamId": [
                        546,
                        "ID!"
                    ],
                    "status": [
                        204,
                        "TeamScopeStatus!"
                    ]
                }
            ],
            "validateStepRuleSet": [
                343,
                {
                    "stepRuleSetId": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "cancelStepRuleSetValidation": [
                343,
                {
                    "jobId": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "stripeCreatePortalSession": [
                1
            ],
            "platformFileCreate": [
                151,
                {
                    "input": [
                        687,
                        "PlatformCdnFileCreateInput!"
                    ],
                    "platformId": [
                        546
                    ],
                    "templateId": [
                        546
                    ]
                }
            ],
            "platformFilePublish": [
                151,
                {
                    "id": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "platformFileGenerateUploadUrl": [
                154,
                {
                    "id": [
                        546,
                        "ID!"
                    ],
                    "size": [
                        17,
                        "Float!"
                    ]
                }
            ],
            "platformFileValidateFileUpload": [
                151,
                {
                    "id": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "platformFileUpdate": [
                151,
                {
                    "id": [
                        546,
                        "ID!"
                    ],
                    "input": [
                        688,
                        "PlatformFileUpdateInput!"
                    ]
                }
            ],
            "platformFileDelete": [
                597,
                {
                    "id": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "platformCreate": [
                471,
                {
                    "input": [
                        689,
                        "CreatePlatformInput!"
                    ]
                }
            ],
            "platformUpdate": [
                471,
                {
                    "id": [
                        546,
                        "ID!"
                    ],
                    "input": [
                        690,
                        "UpdatePlatformInput!"
                    ]
                }
            ],
            "platformDelete": [
                597,
                {
                    "id": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "platformThemeUpdate": [
                471,
                {
                    "platformId": [
                        546,
                        "ID!"
                    ],
                    "input": [
                        691,
                        "PlatformThemeInput!"
                    ]
                }
            ],
            "platformRegisterCustomDomain": [
                147,
                {
                    "platformId": [
                        546,
                        "ID!"
                    ],
                    "hostname": [
                        1,
                        "String!"
                    ]
                }
            ],
            "platformForceCustomDomainRecheck": [
                147,
                {
                    "hostname": [
                        1,
                        "String!"
                    ]
                }
            ],
            "platformRemoveCustomDomain": [
                597,
                {
                    "hostname": [
                        1,
                        "String!"
                    ]
                }
            ],
            "platformTemplateCreate": [
                472,
                {
                    "input": [
                        694,
                        "CreatePlatformTemplateInput!"
                    ]
                }
            ],
            "platformTemplateUpdate": [
                472,
                {
                    "id": [
                        546,
                        "ID!"
                    ],
                    "input": [
                        695,
                        "UpdatePlatformTemplateInput!"
                    ]
                }
            ],
            "platformTemplateApply": [
                471,
                {
                    "platformTemplateId": [
                        546,
                        "ID!"
                    ],
                    "platformId": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "platformTemplateDelete": [
                597,
                {
                    "id": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "organizationSubscriptionItemsUpdate": [
                597,
                {
                    "items": [
                        696,
                        "[OrganizationSubscriptionItemUpdateInput!]!"
                    ],
                    "coupon": [
                        1
                    ],
                    "referral": [
                        1
                    ]
                }
            ],
            "organizationSkillRatingsRegisterMatch": [
                499,
                {
                    "organizationSkillRatingId": [
                        546,
                        "ID!"
                    ],
                    "input": [
                        697,
                        "OrganizationSkillRatingsRegisterMatchInput!"
                    ]
                }
            ],
            "organizationSkillRatingCreate": [
                500,
                {
                    "input": [
                        699,
                        "OrganizationSkillRatingCreateInput!"
                    ]
                }
            ],
            "organizationSkillRatingUpdate": [
                500,
                {
                    "id": [
                        546,
                        "ID!"
                    ],
                    "input": [
                        700,
                        "OrganizationSkillRatingUpdateInput!"
                    ]
                }
            ],
            "organizationSkillRatingDelete": [
                597,
                {
                    "id": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "eventCreate": [
                401,
                {
                    "input": [
                        701,
                        "EventCreateInput!"
                    ]
                }
            ],
            "eventUpdate": [
                401,
                {
                    "input": [
                        702,
                        "EventUpdateInput!"
                    ],
                    "id": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "eventDelete": [
                4,
                {
                    "id": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "eventTicketConfigurationCreate": [
                407,
                {
                    "input": [
                        703,
                        "EventTicketConfigurationCreateInput!"
                    ]
                }
            ],
            "eventTicketConfigurationUpdate": [
                407,
                {
                    "ticketConfigurationId": [
                        546,
                        "ID!"
                    ],
                    "input": [
                        704,
                        "EventTicketConfigurationUpdateInput!"
                    ]
                }
            ],
            "eventTicketConfigurationDelete": [
                407,
                {
                    "ticketConfigurationId": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "eventReservationUpdateStatus": [
                383,
                {
                    "reservationId": [
                        546,
                        "ID!"
                    ],
                    "status": [
                        384,
                        "EventReservationStatus!"
                    ],
                    "confirmPaymentRefundOrCancel": [
                        4
                    ],
                    "refundPayment": [
                        4
                    ],
                    "ticketsToReserve": [
                        705
                    ]
                }
            ],
            "eventReservationConfirmPresence": [
                383,
                {
                    "eventId": [
                        546,
                        "ID!"
                    ],
                    "confirmed": [
                        4,
                        "Boolean!"
                    ]
                }
            ],
            "eventReservationValidateAndPay": [
                389,
                {
                    "eventId": [
                        546,
                        "ID!"
                    ],
                    "options": [
                        707,
                        "EventReservationValidateAndPayInput!"
                    ],
                    "ticketConfigurations": [
                        709,
                        "[EventReservationTicketConfigurationInput!]"
                    ]
                }
            ],
            "eventReservationCreate": [
                383,
                {
                    "eventId": [
                        546,
                        "ID!"
                    ],
                    "groupName": [
                        1
                    ]
                }
            ],
            "eventReservationUpdateTickets": [
                383,
                {
                    "reservationId": [
                        546,
                        "ID!"
                    ],
                    "input": [
                        710,
                        "EventReservationUpdateTicketsInput!"
                    ]
                }
            ],
            "eventReservationStartRegistrationSession": [
                383,
                {
                    "eventId": [
                        546,
                        "ID!"
                    ],
                    "input": [
                        705,
                        "EventReservationRegisterTicketsInput!"
                    ],
                    "replaceReservationId": [
                        546
                    ]
                }
            ],
            "eventReservationCancel": [
                383,
                {
                    "reservationId": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "eventVenueRequestImageUpdate": [
                154,
                {
                    "id": [
                        546,
                        "ID!"
                    ],
                    "size": [
                        17,
                        "Float!"
                    ]
                }
            ],
            "eventVenueValidateImage": [
                417,
                {
                    "id": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "eventVenueCreate": [
                417,
                {
                    "input": [
                        711,
                        "EventVenueCreateInput!"
                    ]
                }
            ],
            "eventVenueUpdate": [
                417,
                {
                    "id": [
                        546,
                        "ID!"
                    ],
                    "input": [
                        712,
                        "EventVenueUpdateInput!"
                    ]
                }
            ],
            "eventVenueDelete": [
                417,
                {
                    "id": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "eventVenueSeatsUpdate": [
                377,
                {
                    "venueId": [
                        546,
                        "ID!"
                    ],
                    "input": [
                        713,
                        "EventVenueSeatsUpdateInput!"
                    ]
                }
            ],
            "eventVenueSeatTypeCreate": [
                413,
                {
                    "venueId": [
                        546,
                        "ID!"
                    ],
                    "input": [
                        716,
                        "EventVenueSeatTypeCreateInput!"
                    ]
                }
            ],
            "eventVenueSeatTypeUpdate": [
                413,
                {
                    "id": [
                        546,
                        "ID!"
                    ],
                    "input": [
                        717,
                        "EventVenueSeatTypeUpdateInput!"
                    ]
                }
            ],
            "eventVenueSeatTypeDelete": [
                413,
                {
                    "id": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "eventCalendarGenerate": [
                411,
                {
                    "input": [
                        718,
                        "EventCalendarGenerateInput!"
                    ]
                }
            ],
            "eventWaitlistJoin": [
                420,
                {
                    "ticketConfigurationId": [
                        546,
                        "ID!"
                    ],
                    "quantity": [
                        81,
                        "Int!"
                    ],
                    "replaceEntryId": [
                        546
                    ]
                }
            ],
            "eventWaitlistLeave": [
                420,
                {
                    "entryId": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "eventWaitlistRemoveEntry": [
                420,
                {
                    "entryId": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "eventReservationChangeTickets": [
                383,
                {
                    "reservationId": [
                        546,
                        "ID!"
                    ],
                    "input": [
                        722,
                        "EventReservationChangeTicketsInput!"
                    ]
                }
            ],
            "eventReservationReleaseTickets": [
                383,
                {
                    "reservationId": [
                        546,
                        "ID!"
                    ],
                    "reservationTicketIds": [
                        546,
                        "[ID!]!"
                    ]
                }
            ],
            "organizationPaymentCollectionConfigurationCreateOrUpdateAccount": [
                1
            ],
            "userGroupInvite": [
                366,
                {
                    "groupId": [
                        546,
                        "ID!"
                    ],
                    "playerId": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "userGroupUpdateName": [
                368,
                {
                    "groupId": [
                        546,
                        "ID!"
                    ],
                    "name": [
                        1
                    ]
                }
            ],
            "userGroupUpdateInvite": [
                366,
                {
                    "groupId": [
                        546,
                        "ID!"
                    ],
                    "status": [
                        367,
                        "UserGroupMemberStatus!"
                    ]
                }
            ],
            "userGroupDeleteInvite": [
                366,
                {
                    "groupId": [
                        546,
                        "ID!"
                    ],
                    "playerId": [
                        546
                    ]
                }
            ],
            "shopCreate": [
                492,
                {
                    "input": [
                        723,
                        "ShopCreateInput!"
                    ]
                }
            ],
            "shopUpdate": [
                492,
                {
                    "id": [
                        546,
                        "ID!"
                    ],
                    "input": [
                        724,
                        "ShopUpdateInput!"
                    ]
                }
            ],
            "shopDelete": [
                492,
                {
                    "id": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "shopCategoryCreate": [
                482,
                {
                    "input": [
                        725,
                        "ShopCategoryCreateInput!"
                    ]
                }
            ],
            "shopCategoryUpdate": [
                482,
                {
                    "id": [
                        546,
                        "ID!"
                    ],
                    "input": [
                        726,
                        "ShopCategoryUpdateInput!"
                    ]
                }
            ],
            "shopCategoryDelete": [
                482,
                {
                    "id": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "playerShopProductPurshase": [
                478,
                {
                    "shopId": [
                        546,
                        "ID!"
                    ],
                    "paymentConfig": [
                        727
                    ],
                    "input": [
                        728,
                        "PlayerShopProductPurshaseInput!"
                    ]
                }
            ],
            "shopProductCreate": [
                489,
                {
                    "shopId": [
                        546,
                        "ID!"
                    ],
                    "input": [
                        730,
                        "ShopProductCreateInput!"
                    ]
                }
            ],
            "shopProductUpdate": [
                489,
                {
                    "productId": [
                        546,
                        "ID!"
                    ],
                    "input": [
                        731,
                        "ShopProductUpdateInput!"
                    ]
                }
            ],
            "shopProductDelete": [
                489,
                {
                    "productId": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "itemCreate": [
                425,
                {
                    "input": [
                        732,
                        "ItemCreateInput!"
                    ]
                }
            ],
            "itemUpdate": [
                425,
                {
                    "id": [
                        546,
                        "ID!"
                    ],
                    "input": [
                        733,
                        "ItemUpdateInput!"
                    ]
                }
            ],
            "itemDelete": [
                425,
                {
                    "id": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "playerItemsUpdate": [
                428,
                {
                    "playerId": [
                        546,
                        "ID!"
                    ],
                    "input": [
                        734,
                        "PlayerItemsUpdateInput!"
                    ]
                }
            ],
            "itemCategoryCreate": [
                431,
                {
                    "input": [
                        736,
                        "ItemCategoryCreateInput!"
                    ]
                }
            ],
            "itemCategoryUpdate": [
                431,
                {
                    "id": [
                        546,
                        "ID!"
                    ],
                    "input": [
                        737,
                        "ItemCategoryUpdateInput!"
                    ]
                }
            ],
            "itemCategoryDelete": [
                431,
                {
                    "id": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "playerItemsTransfer": [
                434,
                {
                    "input": [
                        738,
                        "PlayerItemsTransferInput!"
                    ]
                }
            ],
            "currencyCreate": [
                359,
                {
                    "input": [
                        740,
                        "CurrencyCreateInput!"
                    ]
                }
            ],
            "currencyUpdate": [
                359,
                {
                    "id": [
                        546,
                        "ID!"
                    ],
                    "input": [
                        741,
                        "CurrencyUpdateInput!"
                    ]
                }
            ],
            "currencyDelete": [
                359,
                {
                    "id": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "playerCurrencyUpdate": [
                362,
                {
                    "playerId": [
                        546,
                        "ID!"
                    ],
                    "input": [
                        742,
                        "[PlayerCurrencyUpdateInput!]!"
                    ]
                }
            ],
            "publishMarketplaceApp": [
                164,
                {
                    "input": [
                        744,
                        "PublishMarketplaceAppInput!"
                    ]
                }
            ],
            "updateMarketplaceApp": [
                164,
                {
                    "id": [
                        546,
                        "ID!"
                    ],
                    "input": [
                        745,
                        "UpdateMarketplaceAppInput!"
                    ]
                }
            ],
            "installMarketplaceApp": [
                172,
                {
                    "input": [
                        746,
                        "InstallMarketplaceAppInput!"
                    ]
                }
            ],
            "uninstallMarketplaceApp": [
                4,
                {
                    "marketplaceAppId": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "submitMarketplaceAppReview": [
                169,
                {
                    "input": [
                        747,
                        "SubmitMarketplaceAppReviewInput!"
                    ]
                }
            ],
            "setMarketplaceAppPricing": [
                177,
                {
                    "input": [
                        748,
                        "SetMarketplaceAppPricingInput!"
                    ]
                }
            ],
            "createMarketplaceCheckout": [
                1,
                {
                    "input": [
                        749,
                        "CreateMarketplaceCheckoutInput!"
                    ]
                }
            ],
            "appCreateRelease": [
                162,
                {
                    "marketplaceAppId": [
                        546,
                        "ID!"
                    ],
                    "input": [
                        750,
                        "AppCreateReleaseInput!"
                    ]
                }
            ],
            "appFinalizeRelease": [
                163,
                {
                    "releaseId": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "appPublishRelease": [
                160,
                {
                    "releaseId": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "platformModuleConfigSet": [
                451,
                {
                    "input": [
                        752,
                        "PlatformModuleConfigSetInput!"
                    ]
                }
            ],
            "platformModuleConfigDelete": [
                4,
                {
                    "input": [
                        754,
                        "PlatformModuleConfigDeleteInput!"
                    ]
                }
            ],
            "entityMetafieldSet": [
                454,
                {
                    "input": [
                        755,
                        "SetEntityMetafieldInput!"
                    ]
                }
            ],
            "entityMetafieldDelete": [
                4,
                {
                    "input": [
                        756,
                        "DeleteEntityMetafieldInput!"
                    ]
                }
            ],
            "setObjectMetadata": [
                457,
                {
                    "input": [
                        757,
                        "SetObjectMetadataInput!"
                    ]
                }
            ],
            "removeObjectMetadata": [
                4,
                {
                    "input": [
                        759,
                        "RemoveObjectMetadataInput!"
                    ]
                }
            ],
            "createCustomFieldDefinition": [
                463,
                {
                    "input": [
                        760,
                        "CreateCustomFieldDefinitionInput!"
                    ]
                }
            ],
            "updateCustomFieldDefinition": [
                463,
                {
                    "id": [
                        546,
                        "ID!"
                    ],
                    "input": [
                        762,
                        "UpdateCustomFieldDefinitionInput!"
                    ]
                }
            ],
            "deleteCustomFieldDefinition": [
                4,
                {
                    "id": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "reorderCustomFieldDefinitions": [
                463,
                {
                    "objectType": [
                        460,
                        "ObjectType!"
                    ],
                    "orderedIds": [
                        546,
                        "[ID!]!"
                    ]
                }
            ],
            "setCustomFieldValues": [
                465,
                {
                    "input": [
                        763,
                        "SetCustomFieldValuesInput!"
                    ]
                }
            ],
            "appInstallationPin": [
                172,
                {
                    "input": [
                        765,
                        "AppInstallationPinInput!"
                    ]
                }
            ],
            "appFunctionsSetEnabled": [
                172,
                {
                    "appSlug": [
                        1,
                        "String!"
                    ],
                    "function": [
                        1
                    ],
                    "enabled": [
                        4,
                        "Boolean!"
                    ]
                }
            ],
            "guestWardCreate": [
                89,
                {
                    "input": [
                        766,
                        "GuestWardCreateInput!"
                    ]
                }
            ],
            "guestWardRemove": [
                4,
                {
                    "wardPlayerId": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "guestProfileCreate": [
                98,
                {
                    "input": [
                        767,
                        "GuestProfileCreateInput!"
                    ]
                }
            ],
            "guestProfileUpdate": [
                89,
                {
                    "playerId": [
                        546,
                        "ID!"
                    ],
                    "input": [
                        768,
                        "GuestProfileUpdateInput!"
                    ]
                }
            ],
            "guestGuardianLinkCreate": [
                99,
                {
                    "guardianPlayerId": [
                        546,
                        "ID!"
                    ],
                    "wardPlayerId": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "guestGuardianLinkDelete": [
                4,
                {
                    "id": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "guestConfigurationUpdate": [
                100,
                {
                    "input": [
                        769,
                        "GuestConfigurationInput!"
                    ]
                }
            ],
            "guestLinkExchange": [
                92,
                {
                    "token": [
                        1,
                        "String!"
                    ]
                }
            ],
            "guestSessionEnd": [
                4
            ],
            "guestLinkCreate": [
                97,
                {
                    "input": [
                        770,
                        "GuestLinkCreateInput!"
                    ]
                }
            ],
            "guestLinkRevoke": [
                81,
                {
                    "input": [
                        771,
                        "GuestLinkRevokeInput!"
                    ]
                }
            ],
            "guestSessionsRevoke": [
                81,
                {
                    "playerId": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "guestEnter": [
                92,
                {
                    "input": [
                        772,
                        "GuestEnterInput!"
                    ]
                }
            ],
            "appInstallationConfigSet": [
                84,
                {
                    "appSlug": [
                        1,
                        "String!"
                    ],
                    "values": [
                        773,
                        "[AppConfigValueInput!]!"
                    ]
                }
            ],
            "appFunctionCall": [
                82,
                {
                    "input": [
                        587,
                        "AppFunctionCallInput!"
                    ]
                }
            ],
            "customPermissionCreate": [
                111,
                {
                    "input": [
                        774,
                        "CustomPermissionInput!"
                    ]
                }
            ],
            "customPermissionUpdate": [
                111,
                {
                    "id": [
                        1,
                        "String!"
                    ],
                    "input": [
                        775,
                        "CustomPermissionUpdateInput!"
                    ]
                }
            ],
            "customPermissionDelete": [
                4,
                {
                    "id": [
                        1,
                        "String!"
                    ]
                }
            ],
            "registrationSeriesCreate": [
                269,
                {
                    "input": [
                        776,
                        "RegistrationSeriesCreateInput!"
                    ]
                }
            ],
            "registrationSeriesUpdate": [
                269,
                {
                    "id": [
                        546,
                        "ID!"
                    ],
                    "input": [
                        777,
                        "RegistrationSeriesUpdateInput!"
                    ]
                }
            ],
            "registrationSeriesDelete": [
                4,
                {
                    "id": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "registrationSeriesAssign": [
                4,
                {
                    "seriesId": [
                        546
                    ],
                    "eventIds": [
                        546,
                        "[ID!]"
                    ],
                    "tournamentIds": [
                        546,
                        "[ID!]"
                    ]
                }
            ],
            "organizationModerationUpdate": [
                455,
                {
                    "input": [
                        778,
                        "OrganizationModerationInput!"
                    ]
                }
            ],
            "__typename": [
                1
            ]
        },
        "CreateConfigurationInput": {
            "name": [
                1
            ],
            "description": [
                1
            ],
            "type": [
                31
            ],
            "stepConfiguration": [
                519
            ],
            "tournamentConfiguration": [
                528
            ],
            "__typename": [
                1
            ]
        },
        "LeaderboardRegisterPlayerScoreInput": {
            "leaderboardId": [
                546
            ],
            "playerId": [
                546
            ],
            "score": [
                593
            ],
            "value": [
                17
            ],
            "mode": [
                594
            ],
            "seasonId": [
                546
            ],
            "__typename": [
                1
            ]
        },
        "PositiveInt": {},
        "LeaderboardScoreMode": {},
        "CreateLeaderboardInput": {
            "name": [
                1
            ],
            "description": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "UpdateLeaderboardInput": {
            "name": [
                1
            ],
            "description": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "Void": {},
        "CreateLeaderboardSeasonInput": {
            "name": [
                1
            ],
            "start": [
                11
            ],
            "end": [
                11
            ],
            "startingScore": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "UpdateLeaderboardSeasonInput": {
            "name": [
                1
            ],
            "start": [
                11
            ],
            "end": [
                11
            ],
            "startingScore": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "CreateLeaderboardSeasonBucketInput": {
            "name": [
                1
            ],
            "minScore": [
                17
            ],
            "scoreCalculationType": [
                191
            ],
            "__typename": [
                1
            ]
        },
        "UpdateLeaderboardSeasonBucketInput": {
            "name": [
                1
            ],
            "minScore": [
                17
            ],
            "scoreCalculationType": [
                191
            ],
            "__typename": [
                1
            ]
        },
        "CreateLeaderboardFeedInput": {
            "leaderboardId": [
                546
            ],
            "tournamentId": [
                546
            ],
            "stepId": [
                546
            ],
            "seasonId": [
                546
            ],
            "winPoints": [
                17
            ],
            "lossPoints": [
                17
            ],
            "drawPoints": [
                17
            ],
            "forfeitPoints": [
                17
            ],
            "placementPoints": [
                17
            ],
            "enabled": [
                4
            ],
            "__typename": [
                1
            ]
        },
        "UpdateLeaderboardFeedInput": {
            "seasonId": [
                546
            ],
            "winPoints": [
                17
            ],
            "lossPoints": [
                17
            ],
            "drawPoints": [
                17
            ],
            "forfeitPoints": [
                17
            ],
            "placementPoints": [
                17
            ],
            "enabled": [
                4
            ],
            "__typename": [
                1
            ]
        },
        "UpdateOrganizationInput": {
            "name": [
                1
            ],
            "description": [
                1
            ],
            "configuration": [
                605
            ],
            "__typename": [
                1
            ]
        },
        "OrganizationConfigurationInput": {
            "customFields": [
                511
            ],
            "__typename": [
                1
            ]
        },
        "CreateOrganizationInput": {
            "name": [
                1
            ],
            "description": [
                1
            ],
            "configuration": [
                605
            ],
            "__typename": [
                1
            ]
        },
        "CreateOrganizationGroupInput": {
            "name": [
                1
            ],
            "permissions": [
                510
            ],
            "__typename": [
                1
            ]
        },
        "SetOrganizationMembershipInput": {
            "userId": [
                546
            ],
            "email": [
                76
            ],
            "permissions": [
                510
            ],
            "groupId": [
                546
            ],
            "__typename": [
                1
            ]
        },
        "DeleteOrganizationMembershipInput": {
            "userId": [
                546
            ],
            "__typename": [
                1
            ]
        },
        "CreateOrganizationIdentityProvider": {
            "enabled": [
                4
            ],
            "requiredForPlayerValidation": [
                4
            ],
            "allowLogin": [
                4
            ],
            "description": [
                1
            ],
            "icon": [
                1
            ],
            "identityProviderId": [
                546
            ],
            "name": [
                1
            ],
            "oauth2Configuration": [
                611
            ],
            "openidConfiguration": [
                612
            ],
            "__typename": [
                1
            ]
        },
        "OAuthClientConfigurationInput": {
            "authorizationEndpoint": [
                1
            ],
            "dataRetrievers": [
                509
            ],
            "issuer": [
                1
            ],
            "providerType": [
                242
            ],
            "clientId": [
                1
            ],
            "clientSecret": [
                1
            ],
            "tokenEndpointAuthMethod": [
                243
            ],
            "redirectUrl": [
                1
            ],
            "tokenEndpoint": [
                1
            ],
            "authorizationUrl": [
                1
            ],
            "linkRedirectUrl": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "OpenidConfigurationInput": {
            "authorizationEndpoint": [
                1
            ],
            "dataRetrievers": [
                509
            ],
            "issuer": [
                1
            ],
            "providerType": [
                242
            ],
            "clientId": [
                1
            ],
            "clientSecret": [
                1
            ],
            "redirectUrl": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "UpdateOrganizationIdentityProvider": {
            "enabled": [
                4
            ],
            "requiredForPlayerValidation": [
                4
            ],
            "allowLogin": [
                4
            ],
            "description": [
                1
            ],
            "icon": [
                1
            ],
            "name": [
                1
            ],
            "oauth2Configuration": [
                611
            ],
            "openidConfiguration": [
                612
            ],
            "__typename": [
                1
            ]
        },
        "CreateOrganizationAppInput": {
            "name": [
                1
            ],
            "description": [
                1
            ],
            "public": [
                4
            ],
            "icon": [
                1
            ],
            "shortDescription": [
                1
            ],
            "wellPlayedAccountLogin": [
                4
            ],
            "redirectUrls": [
                1
            ],
            "logoutRedirectUrls": [
                1
            ],
            "loginUrl": [
                1
            ],
            "consentUrl": [
                1
            ],
            "requiresConsent": [
                4
            ],
            "__typename": [
                1
            ]
        },
        "UpdateOrganizationAppInput": {
            "name": [
                1
            ],
            "description": [
                1
            ],
            "icon": [
                1
            ],
            "shortDescription": [
                1
            ],
            "wellPlayedAccountLogin": [
                4
            ],
            "redirectUrls": [
                1
            ],
            "logoutRedirectUrls": [
                1
            ],
            "loginUrl": [
                1
            ],
            "consentUrl": [
                1
            ],
            "requiresConsent": [
                4
            ],
            "__typename": [
                1
            ]
        },
        "AppManifestInput": {
            "version": [
                1
            ],
            "permissions": [
                1
            ],
            "extensions": [
                617
            ],
            "webhookUrl": [
                1
            ],
            "webhookEvents": [
                53
            ],
            "metafieldNamespaces": [
                1
            ],
            "frontendModules": [
                619
            ],
            "config": [
                623
            ],
            "customPermissions": [
                624
            ],
            "storage": [
                625
            ],
            "operations": [
                627
            ],
            "emailTemplates": [
                628
            ],
            "auditTypes": [
                629
            ],
            "functions": [
                631
            ],
            "codeAuthorized": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "ExtensionPointInput": {
            "type": [
                120
            ],
            "label": [
                1
            ],
            "activePages": [
                1
            ],
            "size": [
                618
            ],
            "__typename": [
                1
            ]
        },
        "ExtensionPointSizeInput": {
            "maxWidth": [
                81
            ],
            "maxHeight": [
                81
            ],
            "__typename": [
                1
            ]
        },
        "FrontendModuleInput": {
            "name": [
                1
            ],
            "displayName": [
                1
            ],
            "description": [
                1
            ],
            "exportName": [
                1
            ],
            "version": [
                1
            ],
            "propsSchema": [
                620
            ],
            "events": [
                622
            ],
            "__typename": [
                1
            ]
        },
        "FrontendModulePropEntryInput": {
            "key": [
                1
            ],
            "type": [
                115
            ],
            "label": [
                1
            ],
            "description": [
                1
            ],
            "required": [
                4
            ],
            "defaultValue": [
                1
            ],
            "options": [
                621
            ],
            "param": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "FrontendModulePropOptionInput": {
            "label": [
                1
            ],
            "value": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "FrontendModuleEventInput": {
            "name": [
                1
            ],
            "description": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "AppConfigDeclInput": {
            "key": [
                1
            ],
            "type": [
                85
            ],
            "label": [
                1
            ],
            "description": [
                1
            ],
            "required": [
                4
            ],
            "defaultValue": [
                1
            ],
            "options": [
                1
            ],
            "min": [
                17
            ],
            "max": [
                17
            ],
            "pattern": [
                1
            ],
            "public": [
                4
            ],
            "__typename": [
                1
            ]
        },
        "AppCustomPermissionDeclInput": {
            "name": [
                1
            ],
            "description": [
                1
            ],
            "resources": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "AppStorageDeclInput": {
            "collections": [
                626
            ],
            "__typename": [
                1
            ]
        },
        "AppStorageCollectionDeclInput": {
            "name": [
                1
            ],
            "ttlSeconds": [
                81
            ],
            "__typename": [
                1
            ]
        },
        "AppOperationDeclInput": {
            "name": [
                1
            ],
            "file": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "AppEmailTemplateDeclInput": {
            "key": [
                1
            ],
            "subject": [
                1
            ],
            "file": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "AppAuditTypeDeclInput": {
            "type": [
                1
            ],
            "fields": [
                630
            ],
            "__typename": [
                1
            ]
        },
        "AppFieldDeclInput": {
            "name": [
                1
            ],
            "type": [
                122
            ],
            "required": [
                4
            ],
            "options": [
                1
            ],
            "fields": [
                630
            ],
            "items": [
                630
            ],
            "maxLength": [
                81
            ],
            "min": [
                17
            ],
            "max": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "AppFunctionDeclInput": {
            "name": [
                1
            ],
            "file": [
                1
            ],
            "trigger": [
                632
            ],
            "invoker": [
                139
            ],
            "runAs": [
                140
            ],
            "input": [
                630
            ],
            "output": [
                630
            ],
            "preload": [
                633
            ],
            "requires": [
                635
            ],
            "__typename": [
                1
            ]
        },
        "AppFunctionTriggerInput": {
            "type": [
                131
            ],
            "readOnly": [
                4
            ],
            "cacheSeconds": [
                81
            ],
            "hookPoint": [
                132
            ],
            "onError": [
                133
            ],
            "timeoutMs": [
                81
            ],
            "events": [
                53
            ],
            "selfTrigger": [
                4
            ],
            "cron": [
                1
            ],
            "timezone": [
                1
            ],
            "lifecycle": [
                134
            ],
            "__typename": [
                1
            ]
        },
        "AppFunctionPreloadDeclInput": {
            "name": [
                1
            ],
            "op": [
                1
            ],
            "vars": [
                634
            ],
            "__typename": [
                1
            ]
        },
        "AppFunctionPreloadVarInput": {
            "name": [
                1
            ],
            "value": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "AppFunctionRequirementDeclInput": {
            "permission": [
                1
            ],
            "resource": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "CreateAppReleaseInput": {
            "version": [
                1
            ],
            "notes": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "CreateWebhookInput": {
            "events": [
                53
            ],
            "url": [
                1
            ],
            "description": [
                1
            ],
            "active": [
                4
            ],
            "__typename": [
                1
            ]
        },
        "UpdateWebhookInput": {
            "events": [
                53
            ],
            "url": [
                1
            ],
            "description": [
                1
            ],
            "active": [
                4
            ],
            "__typename": [
                1
            ]
        },
        "SetOrganizationAttachedAppInput": {
            "appId": [
                1
            ],
            "permissions": [
                510
            ],
            "groupId": [
                546
            ],
            "__typename": [
                1
            ]
        },
        "DeleteOrganizationAttachedAppInput": {
            "appId": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "EmailSendFromTemplateInput": {
            "triggerEvent": [
                49
            ],
            "playerIds": [
                546
            ],
            "variables": [
                512
            ],
            "__typename": [
                1
            ]
        },
        "EmailSendFromCustomInput": {
            "emailField": [
                524
            ],
            "playerIds": [
                546
            ],
            "subject": [
                1
            ],
            "body": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "EmailTemplateCreateInput": {
            "triggerEvent": [
                49
            ],
            "default": [
                4
            ],
            "name": [
                1
            ],
            "title": [
                1
            ],
            "contents": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "EmailTemplateUpdateInput": {
            "triggerEvent": [
                49
            ],
            "default": [
                4
            ],
            "name": [
                1
            ],
            "title": [
                1
            ],
            "contents": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "CreatePlayerInput": {
            "username": [
                1
            ],
            "description": [
                1
            ],
            "ownerId": [
                546
            ],
            "organizationCustomId": [
                1
            ],
            "customFields": [
                646
            ],
            "__typename": [
                1
            ]
        },
        "PlayerCustomFieldInput": {
            "property": [
                1
            ],
            "value": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "UpdatePlayerInput": {
            "username": [
                1
            ],
            "description": [
                1
            ],
            "ownerId": [
                546
            ],
            "organizationCustomId": [
                1
            ],
            "customFields": [
                646
            ],
            "__typename": [
                1
            ]
        },
        "UpdateMePlayerInput": {
            "username": [
                1
            ],
            "description": [
                1
            ],
            "customFields": [
                646
            ],
            "__typename": [
                1
            ]
        },
        "CreateTournamentInput": {
            "title": [
                1
            ],
            "description": [
                1
            ],
            "startAt": [
                11
            ],
            "endAt": [
                11
            ],
            "startRegistrationsAt": [
                11
            ],
            "endRegistrationsAt": [
                11
            ],
            "visibleAt": [
                11
            ],
            "configuration": [
                650
            ],
            "__typename": [
                1
            ]
        },
        "UpdateTournamentConfigurationOrImportFromIdInput": {
            "fromId": [
                546
            ],
            "configuration": [
                651
            ],
            "__typename": [
                1
            ]
        },
        "UpdateTournamentConfigurationInput": {
            "type": [
                31
            ],
            "teamMinSize": [
                17
            ],
            "teamMaxSize": [
                17
            ],
            "teamsCount": [
                17
            ],
            "teamStatusAfterRegistration": [
                46
            ],
            "registrationConditions": [
                527
            ],
            "customFields": [
                511
            ],
            "__typename": [
                1
            ]
        },
        "UpdateTournamentInput": {
            "title": [
                1
            ],
            "description": [
                1
            ],
            "startAt": [
                11
            ],
            "endAt": [
                11
            ],
            "startRegistrationsAt": [
                11
            ],
            "endRegistrationsAt": [
                11
            ],
            "visibleAt": [
                11
            ],
            "configuration": [
                650
            ],
            "__typename": [
                1
            ]
        },
        "CreateTournamentStepInput": {
            "name": [
                1
            ],
            "description": [
                1
            ],
            "order": [
                17
            ],
            "type": [
                266
            ],
            "properties": [
                512
            ],
            "__typename": [
                1
            ]
        },
        "SeedStepInput": {
            "stepId": [
                546
            ],
            "orderedTeamIds": [
                546
            ],
            "pins": [
                655
            ],
            "__typename": [
                1
            ]
        },
        "SeedingPinInput": {
            "teamId": [
                546
            ],
            "groupId": [
                546
            ],
            "gameId": [
                546
            ],
            "slotIndex": [
                81
            ],
            "__typename": [
                1
            ]
        },
        "SeedStepLegacyInput": {
            "stepId": [
                546
            ],
            "automaticSeeding": [
                657
            ],
            "manualSeeding": [
                660
            ],
            "__typename": [
                1
            ]
        },
        "AutomaticSeedingInput": {
            "seedingMechanism": [
                658
            ],
            "groupRepartitionMechanism": [
                659
            ],
            "teams": [
                546
            ],
            "__typename": [
                1
            ]
        },
        "SeedingMechanism": {},
        "GroupRepartitionMechanism": {},
        "ManualSeedingInput": {
            "groups": [
                661
            ],
            "__typename": [
                1
            ]
        },
        "ManualSeedingGroupInput": {
            "group": [
                546
            ],
            "teams": [
                546
            ],
            "__typename": [
                1
            ]
        },
        "UpdateMatchScoreInput": {
            "teamId": [
                546
            ],
            "variables": [
                663
            ],
            "forcedScoreValue": [
                17
            ],
            "status": [
                282
            ],
            "__typename": [
                1
            ]
        },
        "UpdateTournamentMatchScoreVariablesInput": {
            "formulaName": [
                1
            ],
            "value": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "RegisterCustomTeamsInput": {
            "customTeams": [
                665
            ],
            "__typename": [
                1
            ]
        },
        "RegisterCustomTeamInput": {
            "name": [
                1
            ],
            "tag": [
                1
            ],
            "customFields": [
                512
            ],
            "fromExistingTeamId": [
                546
            ],
            "members": [
                666
            ],
            "status": [
                59
            ],
            "__typename": [
                1
            ]
        },
        "CustomTeamMemberInput": {
            "playerId": [
                546
            ],
            "player": [
                645
            ],
            "__typename": [
                1
            ]
        },
        "RegisterTournamentTeamInput": {
            "name": [
                1
            ],
            "tag": [
                1
            ],
            "customFields": [
                512
            ],
            "fromExistingTeamId": [
                546
            ],
            "__typename": [
                1
            ]
        },
        "UpdateTournamentTeamInput": {
            "name": [
                1
            ],
            "tag": [
                1
            ],
            "customFields": [
                512
            ],
            "__typename": [
                1
            ]
        },
        "TournamentAdminUpsertInput": {
            "tournamentId": [
                546
            ],
            "accountId": [
                546
            ],
            "permissions": [
                286
            ],
            "__typename": [
                1
            ]
        },
        "TournamentAdminDeleteInput": {
            "tournamentId": [
                546
            ],
            "accountId": [
                546
            ],
            "__typename": [
                1
            ]
        },
        "OpenPoolCreateMatchInput": {
            "stepId": [
                546
            ],
            "teamIds": [
                546
            ],
            "groupId": [
                546
            ],
            "label": [
                1
            ],
            "idempotencyKey": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "TournamentTeamMemberAddInput": {
            "teamId": [
                546
            ],
            "playerId": [
                546
            ],
            "moveFromOtherTeam": [
                4
            ],
            "removeEmptySourceTeam": [
                4
            ],
            "setAsManager": [
                4
            ],
            "__typename": [
                1
            ]
        },
        "CreateStepRuleSetInput": {
            "scoring": [
                674
            ],
            "advancementRules": [
                676
            ],
            "crossStepRules": [
                678
            ],
            "structureTemplate": [
                680
            ],
            "__typename": [
                1
            ]
        },
        "CreateScoringInput": {
            "aggregation": [
                295
            ],
            "formula": [
                1
            ],
            "winPoints": [
                81
            ],
            "lossPoints": [
                81
            ],
            "drawPoints": [
                81
            ],
            "forfeitPoints": [
                81
            ],
            "tiebreakers": [
                675
            ],
            "__typename": [
                1
            ]
        },
        "CreateTiebreakerInput": {
            "order": [
                81
            ],
            "type": [
                292
            ],
            "formula": [
                1
            ],
            "sortOrder": [
                293
            ],
            "__typename": [
                1
            ]
        },
        "CreateAdvancementRuleInput": {
            "name": [
                1
            ],
            "description": [
                1
            ],
            "order": [
                81
            ],
            "triggerType": [
                199
            ],
            "triggerScope": [
                1
            ],
            "condition": [
                1
            ],
            "actions": [
                677
            ],
            "autoExecute": [
                4
            ],
            "allowManualOverride": [
                4
            ],
            "purpose": [
                290
            ],
            "__typename": [
                1
            ]
        },
        "RuleActionInput": {
            "type": [
                288
            ],
            "script": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "CreateCrossStepRuleInput": {
            "sourceStepId": [
                546
            ],
            "sourceRelative": [
                303
            ],
            "dataSource": [
                201
            ],
            "usage": [
                679
            ],
            "__typename": [
                1
            ]
        },
        "CrossStepUsageInput": {
            "type": [
                301
            ],
            "condition": [
                1
            ],
            "formula": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "CreateStructureTemplateInput": {
            "groupTemplates": [
                681
            ],
            "__typename": [
                1
            ]
        },
        "CreateGroupTemplateInput": {
            "name": [
                1
            ],
            "description": [
                1
            ],
            "order": [
                81
            ],
            "teamSlotsExpr": [
                1
            ],
            "generationScript": [
                1
            ],
            "roundTemplates": [
                682
            ],
            "bestOfExpr": [
                1
            ],
            "teamSlotsPerGameExpr": [
                1
            ],
            "roundCountExpr": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "CreateRoundTemplateInput": {
            "name": [
                1
            ],
            "order": [
                81
            ],
            "gameTemplates": [
                683
            ],
            "__typename": [
                1
            ]
        },
        "CreateGameTemplateInput": {
            "order": [
                81
            ],
            "teamSlots": [
                81
            ],
            "bestOf": [
                81
            ],
            "onWinTarget": [
                1
            ],
            "onWinSourceSlot": [
                81
            ],
            "onWinTargetSlot": [
                81
            ],
            "onLossTarget": [
                1
            ],
            "onLossSourceSlot": [
                81
            ],
            "onLossTargetSlot": [
                81
            ],
            "__typename": [
                1
            ]
        },
        "CreatePresetScriptInput": {
            "name": [
                1
            ],
            "description": [
                1
            ],
            "script": [
                1
            ],
            "parameters": [
                685
            ],
            "__typename": [
                1
            ]
        },
        "PresetParameterInput": {
            "name": [
                1
            ],
            "type": [
                306
            ],
            "required": [
                4
            ],
            "defaultValue": [
                1
            ],
            "description": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "UpdatePresetScriptInput": {
            "name": [
                1
            ],
            "description": [
                1
            ],
            "script": [
                1
            ],
            "parameters": [
                685
            ],
            "__typename": [
                1
            ]
        },
        "PlatformCdnFileCreateInput": {
            "name": [
                1
            ],
            "type": [
                152
            ],
            "config": [
                531
            ],
            "__typename": [
                1
            ]
        },
        "PlatformFileUpdateInput": {
            "config": [
                531
            ],
            "__typename": [
                1
            ]
        },
        "CreatePlatformInput": {
            "name": [
                1
            ],
            "configuration": [
                541
            ],
            "appId": [
                1
            ],
            "subdomain": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "UpdatePlatformInput": {
            "name": [
                1
            ],
            "configuration": [
                541
            ],
            "appId": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "PlatformThemeInput": {
            "primaryColor": [
                1
            ],
            "secondaryColor": [
                1
            ],
            "backgroundColor": [
                1
            ],
            "surfaceColor": [
                1
            ],
            "textColor": [
                1
            ],
            "textMutedColor": [
                1
            ],
            "fontFamily": [
                1
            ],
            "headingFont": [
                1
            ],
            "borderRadius": [
                1
            ],
            "logoUrl": [
                1
            ],
            "socialLinks": [
                692
            ],
            "sections": [
                693
            ],
            "__typename": [
                1
            ]
        },
        "PlatformThemeSocialLinksInput": {
            "twitter": [
                1
            ],
            "discord": [
                1
            ],
            "twitch": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "PlatformThemeSectionConfigInput": {
            "name": [
                1
            ],
            "visible": [
                4
            ],
            "order": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "CreatePlatformTemplateInput": {
            "name": [
                1
            ],
            "description": [
                1
            ],
            "screenshotUrl": [
                155
            ],
            "public": [
                4
            ],
            "__typename": [
                1
            ]
        },
        "UpdatePlatformTemplateInput": {
            "name": [
                1
            ],
            "description": [
                1
            ],
            "screenshotUrl": [
                155
            ],
            "public": [
                4
            ],
            "__typename": [
                1
            ]
        },
        "OrganizationSubscriptionItemUpdateInput": {
            "subscriptionItemId": [
                546
            ],
            "count": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "OrganizationSkillRatingsRegisterMatchInput": {
            "teams": [
                698
            ],
            "__typename": [
                1
            ]
        },
        "OrganizationSkillRatingsRegisterMatchTeamInput": {
            "players": [
                546
            ],
            "__typename": [
                1
            ]
        },
        "OrganizationSkillRatingCreateInput": {
            "name": [
                1
            ],
            "description": [
                1
            ],
            "type": [
                501
            ],
            "configuration": [
                545
            ],
            "__typename": [
                1
            ]
        },
        "OrganizationSkillRatingUpdateInput": {
            "name": [
                1
            ],
            "description": [
                1
            ],
            "type": [
                501
            ],
            "configuration": [
                545
            ],
            "__typename": [
                1
            ]
        },
        "EventCreateInput": {
            "title": [
                1
            ],
            "description": [
                1
            ],
            "startAt": [
                11
            ],
            "endAt": [
                11
            ],
            "startRegistrationsAt": [
                11
            ],
            "endRegistrationsAt": [
                11
            ],
            "visibleAt": [
                11
            ],
            "configuration": [
                537
            ],
            "eventVenueId": [
                546
            ],
            "tournamentId": [
                546
            ],
            "__typename": [
                1
            ]
        },
        "EventUpdateInput": {
            "title": [
                1
            ],
            "description": [
                1
            ],
            "startAt": [
                11
            ],
            "endAt": [
                11
            ],
            "startRegistrationsAt": [
                11
            ],
            "endRegistrationsAt": [
                11
            ],
            "visibleAt": [
                11
            ],
            "configuration": [
                537
            ],
            "eventVenueId": [
                546
            ],
            "tournamentId": [
                546
            ],
            "__typename": [
                1
            ]
        },
        "EventTicketConfigurationCreateInput": {
            "name": [
                1
            ],
            "description": [
                1
            ],
            "price": [
                17
            ],
            "currency": [
                408
            ],
            "maxCount": [
                17
            ],
            "buyable": [
                4
            ],
            "eventId": [
                546
            ],
            "seatTypeId": [
                546
            ],
            "configuration": [
                538
            ],
            "startsAt": [
                11
            ],
            "endsAt": [
                11
            ],
            "stateReason": [
                1
            ],
            "tournamentId": [
                546
            ],
            "state": [
                409
            ],
            "__typename": [
                1
            ]
        },
        "EventTicketConfigurationUpdateInput": {
            "name": [
                1
            ],
            "description": [
                1
            ],
            "price": [
                17
            ],
            "currency": [
                408
            ],
            "maxCount": [
                17
            ],
            "buyable": [
                4
            ],
            "seatTypeId": [
                546
            ],
            "configuration": [
                538
            ],
            "startsAt": [
                11
            ],
            "endsAt": [
                11
            ],
            "stateReason": [
                1
            ],
            "tournamentId": [
                546
            ],
            "state": [
                409
            ],
            "__typename": [
                1
            ]
        },
        "EventReservationRegisterTicketsInput": {
            "tickets": [
                706
            ],
            "groupName": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "EventReservationRegisterTicketInput": {
            "ticketConfigurationId": [
                546
            ],
            "quantity": [
                17
            ],
            "reservedSeats": [
                546
            ],
            "__typename": [
                1
            ]
        },
        "EventReservationValidateAndPayInput": {
            "successUrl": [
                1
            ],
            "canceledUrl": [
                1
            ],
            "returnUrl": [
                1
            ],
            "uiMode": [
                708
            ],
            "__typename": [
                1
            ]
        },
        "StripeUiMode": {},
        "EventReservationTicketConfigurationInput": {
            "ticketId": [
                546
            ],
            "customFields": [
                512
            ],
            "__typename": [
                1
            ]
        },
        "EventReservationUpdateTicketsInput": {
            "ticketIdsToRelease": [
                546
            ],
            "ticketIdsToAdd": [
                706
            ],
            "ticketConfigurations": [
                709
            ],
            "__typename": [
                1
            ]
        },
        "EventVenueCreateInput": {
            "name": [
                1
            ],
            "description": [
                1
            ],
            "address": [
                1
            ],
            "city": [
                1
            ],
            "state": [
                1
            ],
            "country": [
                1
            ],
            "postalCode": [
                1
            ],
            "timezone": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "EventVenueUpdateInput": {
            "name": [
                1
            ],
            "description": [
                1
            ],
            "address": [
                1
            ],
            "city": [
                1
            ],
            "state": [
                1
            ],
            "country": [
                1
            ],
            "postalCode": [
                1
            ],
            "timezone": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "EventVenueSeatsUpdateInput": {
            "updateSeats": [
                714
            ],
            "createSeats": [
                715
            ],
            "deleteSeats": [
                546
            ],
            "__typename": [
                1
            ]
        },
        "EventVenueSeatUpdateInput": {
            "name": [
                1
            ],
            "configuration": [
                534
            ],
            "seatTypeId": [
                546
            ],
            "id": [
                546
            ],
            "__typename": [
                1
            ]
        },
        "EventVenueSeatCreateInput": {
            "name": [
                1
            ],
            "configuration": [
                534
            ],
            "seatTypeId": [
                546
            ],
            "__typename": [
                1
            ]
        },
        "EventVenueSeatTypeCreateInput": {
            "name": [
                1
            ],
            "description": [
                1
            ],
            "configuration": [
                539
            ],
            "__typename": [
                1
            ]
        },
        "EventVenueSeatTypeUpdateInput": {
            "name": [
                1
            ],
            "description": [
                1
            ],
            "configuration": [
                539
            ],
            "__typename": [
                1
            ]
        },
        "EventCalendarGenerateInput": {
            "days": [
                719
            ],
            "slots": [
                720
            ],
            "event": [
                721
            ],
            "registrationSeriesId": [
                546
            ],
            "__typename": [
                1
            ]
        },
        "EventCalendarDayInput": {
            "venueId": [
                546
            ],
            "date": [
                1
            ],
            "tournamentId": [
                546
            ],
            "slots": [
                720
            ],
            "__typename": [
                1
            ]
        },
        "EventCalendarSlotTemplateInput": {
            "firstStartTime": [
                1
            ],
            "lastStartTime": [
                1
            ],
            "intervalMinutes": [
                81
            ],
            "durationMinutes": [
                81
            ],
            "maxCount": [
                81
            ],
            "price": [
                81
            ],
            "currency": [
                1
            ],
            "namePattern": [
                1
            ],
            "description": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "EventCalendarEventTemplateInput": {
            "titlePattern": [
                1
            ],
            "description": [
                1
            ],
            "configuration": [
                537
            ],
            "startRegistrationsAt": [
                11
            ],
            "endRegistrationsAt": [
                11
            ],
            "visibleAt": [
                11
            ],
            "__typename": [
                1
            ]
        },
        "EventReservationChangeTicketsInput": {
            "targetEventId": [
                546
            ],
            "tickets": [
                706
            ],
            "__typename": [
                1
            ]
        },
        "ShopCreateInput": {
            "externalId": [
                1
            ],
            "name": [
                1
            ],
            "description": [
                1
            ],
            "metadata": [
                512
            ],
            "__typename": [
                1
            ]
        },
        "ShopUpdateInput": {
            "externalId": [
                1
            ],
            "name": [
                1
            ],
            "description": [
                1
            ],
            "metadata": [
                512
            ],
            "__typename": [
                1
            ]
        },
        "ShopCategoryCreateInput": {
            "externalId": [
                1
            ],
            "name": [
                1
            ],
            "description": [
                1
            ],
            "metadata": [
                512
            ],
            "shopId": [
                546
            ],
            "__typename": [
                1
            ]
        },
        "ShopCategoryUpdateInput": {
            "externalId": [
                1
            ],
            "name": [
                1
            ],
            "description": [
                1
            ],
            "metadata": [
                512
            ],
            "__typename": [
                1
            ]
        },
        "PaymentInput": {
            "successUrl": [
                1
            ],
            "canceledUrl": [
                1
            ],
            "returnUrl": [
                1
            ],
            "uiMode": [
                708
            ],
            "__typename": [
                1
            ]
        },
        "PlayerShopProductPurshaseInput": {
            "items": [
                729
            ],
            "__typename": [
                1
            ]
        },
        "PlayerShopProductPurshaseItemInput": {
            "shopProductId": [
                546
            ],
            "quantity": [
                81
            ],
            "__typename": [
                1
            ]
        },
        "ShopProductCreateInput": {
            "name": [
                1
            ],
            "externalId": [
                1
            ],
            "description": [
                1
            ],
            "categoryId": [
                546
            ],
            "price": [
                17
            ],
            "configuration": [
                542
            ],
            "metadata": [
                512
            ],
            "visibleAt": [
                11
            ],
            "currency": [
                408
            ],
            "items": [
                544
            ],
            "currencyPrices": [
                543
            ],
            "__typename": [
                1
            ]
        },
        "ShopProductUpdateInput": {
            "name": [
                1
            ],
            "externalId": [
                1
            ],
            "description": [
                1
            ],
            "categoryId": [
                546
            ],
            "price": [
                17
            ],
            "configuration": [
                542
            ],
            "metadata": [
                512
            ],
            "visibleAt": [
                11
            ],
            "currency": [
                408
            ],
            "items": [
                544
            ],
            "currencyPrices": [
                543
            ],
            "__typename": [
                1
            ]
        },
        "ItemCreateInput": {
            "name": [
                1
            ],
            "externalId": [
                1
            ],
            "description": [
                1
            ],
            "metadata": [
                512
            ],
            "categoryId": [
                546
            ],
            "__typename": [
                1
            ]
        },
        "ItemUpdateInput": {
            "name": [
                1
            ],
            "externalId": [
                1
            ],
            "description": [
                1
            ],
            "metadata": [
                512
            ],
            "categoryId": [
                546
            ],
            "__typename": [
                1
            ]
        },
        "PlayerItemsUpdateInput": {
            "items": [
                735
            ],
            "__typename": [
                1
            ]
        },
        "PlayerItemsUpdateItemInput": {
            "itemId": [
                546
            ],
            "set": [
                81
            ],
            "add": [
                81
            ],
            "remove": [
                81
            ],
            "__typename": [
                1
            ]
        },
        "ItemCategoryCreateInput": {
            "name": [
                1
            ],
            "externalId": [
                1
            ],
            "description": [
                1
            ],
            "metadata": [
                512
            ],
            "__typename": [
                1
            ]
        },
        "ItemCategoryUpdateInput": {
            "name": [
                1
            ],
            "externalId": [
                1
            ],
            "description": [
                1
            ],
            "metadata": [
                512
            ],
            "__typename": [
                1
            ]
        },
        "PlayerItemsTransferInput": {
            "fromPlayerId": [
                546
            ],
            "toPlayerId": [
                546
            ],
            "items": [
                739
            ],
            "__typename": [
                1
            ]
        },
        "PlayerItemsTransferItemInput": {
            "itemId": [
                546
            ],
            "quantity": [
                81
            ],
            "__typename": [
                1
            ]
        },
        "CurrencyCreateInput": {
            "symbol": [
                1
            ],
            "name": [
                1
            ],
            "externalId": [
                1
            ],
            "description": [
                1
            ],
            "hidden": [
                4
            ],
            "metadata": [
                512
            ],
            "__typename": [
                1
            ]
        },
        "CurrencyUpdateInput": {
            "symbol": [
                1
            ],
            "name": [
                1
            ],
            "externalId": [
                1
            ],
            "description": [
                1
            ],
            "hidden": [
                4
            ],
            "metadata": [
                512
            ],
            "__typename": [
                1
            ]
        },
        "PlayerCurrencyUpdateInput": {
            "items": [
                743
            ],
            "__typename": [
                1
            ]
        },
        "PlayerCurrencyUpdateItemInput": {
            "currencyId": [
                546
            ],
            "forceBalance": [
                17
            ],
            "add": [
                17
            ],
            "remove": [
                17
            ],
            "__typename": [
                1
            ]
        },
        "PublishMarketplaceAppInput": {
            "organizationAppId": [
                546
            ],
            "manifest": [
                616
            ],
            "name": [
                1
            ],
            "description": [
                1
            ],
            "shortDescription": [
                1
            ],
            "icon": [
                1
            ],
            "screenshots": [
                1
            ],
            "categories": [
                1
            ],
            "version": [
                1
            ],
            "privacyPolicyUrl": [
                1
            ],
            "supportUrl": [
                1
            ],
            "websiteUrl": [
                1
            ],
            "slug": [
                1
            ],
            "visibility": [
                166
            ],
            "allowedOrganizationIds": [
                546
            ],
            "__typename": [
                1
            ]
        },
        "UpdateMarketplaceAppInput": {
            "manifest": [
                616
            ],
            "name": [
                1
            ],
            "description": [
                1
            ],
            "shortDescription": [
                1
            ],
            "icon": [
                1
            ],
            "screenshots": [
                1
            ],
            "categories": [
                1
            ],
            "version": [
                1
            ],
            "privacyPolicyUrl": [
                1
            ],
            "supportUrl": [
                1
            ],
            "websiteUrl": [
                1
            ],
            "slug": [
                1
            ],
            "visibility": [
                166
            ],
            "allowedOrganizationIds": [
                546
            ],
            "__typename": [
                1
            ]
        },
        "InstallMarketplaceAppInput": {
            "marketplaceAppId": [
                546
            ],
            "grantedPermissions": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "SubmitMarketplaceAppReviewInput": {
            "marketplaceAppId": [
                546
            ],
            "rating": [
                81
            ],
            "title": [
                1
            ],
            "body": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "SetMarketplaceAppPricingInput": {
            "marketplaceAppId": [
                546
            ],
            "type": [
                178
            ],
            "priceAmountCents": [
                81
            ],
            "currency": [
                1
            ],
            "trialDays": [
                81
            ],
            "__typename": [
                1
            ]
        },
        "CreateMarketplaceCheckoutInput": {
            "marketplaceAppId": [
                546
            ],
            "successUrl": [
                1
            ],
            "cancelUrl": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "AppCreateReleaseInput": {
            "version": [
                1
            ],
            "manifest": [
                616
            ],
            "releaseNotes": [
                1
            ],
            "hasExtensionBundle": [
                4
            ],
            "hasModuleBundle": [
                4
            ],
            "extensionBundleSize": [
                81
            ],
            "moduleBundleSize": [
                81
            ],
            "files": [
                751
            ],
            "__typename": [
                1
            ]
        },
        "AppReleaseFileInput": {
            "kind": [
                157
            ],
            "name": [
                1
            ],
            "content": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "PlatformModuleConfigSetInput": {
            "platformId": [
                546
            ],
            "marketplaceAppId": [
                546
            ],
            "moduleName": [
                1
            ],
            "props": [
                753
            ],
            "__typename": [
                1
            ]
        },
        "ModuleConfigPropInput": {
            "key": [
                1
            ],
            "value": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "PlatformModuleConfigDeleteInput": {
            "platformId": [
                546
            ],
            "marketplaceAppId": [
                546
            ],
            "moduleName": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "SetEntityMetafieldInput": {
            "namespace": [
                1
            ],
            "entityType": [
                1
            ],
            "entityId": [
                546
            ],
            "key": [
                1
            ],
            "value": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "DeleteEntityMetafieldInput": {
            "namespace": [
                1
            ],
            "entityType": [
                1
            ],
            "entityId": [
                546
            ],
            "key": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "SetObjectMetadataInput": {
            "objectType": [
                460
            ],
            "objectId": [
                546
            ],
            "entries": [
                758
            ],
            "__typename": [
                1
            ]
        },
        "MetadataEntryInput": {
            "key": [
                1
            ],
            "value": [
                1
            ],
            "type": [
                458
            ],
            "visibility": [
                459
            ],
            "__typename": [
                1
            ]
        },
        "RemoveObjectMetadataInput": {
            "objectType": [
                460
            ],
            "objectId": [
                546
            ],
            "keys": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "CreateCustomFieldDefinitionInput": {
            "objectType": [
                460
            ],
            "key": [
                1
            ],
            "name": [
                1
            ],
            "description": [
                1
            ],
            "type": [
                464
            ],
            "required": [
                4
            ],
            "unique": [
                4
            ],
            "order": [
                81
            ],
            "visibility": [
                20
            ],
            "editability": [
                21
            ],
            "options": [
                761
            ],
            "defaultValue": [
                1
            ],
            "validationRegex": [
                1
            ],
            "moderated": [
                4
            ],
            "__typename": [
                1
            ]
        },
        "CustomFieldOptionInput": {
            "label": [
                1
            ],
            "value": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "UpdateCustomFieldDefinitionInput": {
            "name": [
                1
            ],
            "description": [
                1
            ],
            "required": [
                4
            ],
            "unique": [
                4
            ],
            "order": [
                81
            ],
            "visibility": [
                20
            ],
            "editability": [
                21
            ],
            "options": [
                761
            ],
            "defaultValue": [
                1
            ],
            "validationRegex": [
                1
            ],
            "moderated": [
                4
            ],
            "__typename": [
                1
            ]
        },
        "SetCustomFieldValuesInput": {
            "objectType": [
                460
            ],
            "objectId": [
                546
            ],
            "fields": [
                764
            ],
            "deleteKeys": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "CustomFieldValueInput": {
            "key": [
                1
            ],
            "value": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "AppInstallationPinInput": {
            "appSlug": [
                1
            ],
            "version": [
                1
            ],
            "grantedPermissions": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "GuestWardCreateInput": {
            "firstName": [
                1
            ],
            "lastName": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "GuestProfileCreateInput": {
            "email": [
                76
            ],
            "firstName": [
                1
            ],
            "lastName": [
                1
            ],
            "origin": [
                90
            ],
            "guardianPlayerId": [
                546
            ],
            "__typename": [
                1
            ]
        },
        "GuestProfileUpdateInput": {
            "email": [
                76
            ],
            "clearEmail": [
                4
            ],
            "firstName": [
                1
            ],
            "lastName": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "GuestConfigurationInput": {
            "selfEntry": [
                101
            ],
            "sessionTtlMinutes": [
                81
            ],
            "maxWardsPerGuardian": [
                81
            ],
            "__typename": [
                1
            ]
        },
        "GuestLinkCreateInput": {
            "playerId": [
                546
            ],
            "purpose": [
                1
            ],
            "expiresAt": [
                11
            ],
            "maxUses": [
                593
            ],
            "data": [
                1
            ],
            "revokePrevious": [
                4
            ],
            "__typename": [
                1
            ]
        },
        "GuestLinkRevokeInput": {
            "id": [
                546
            ],
            "playerId": [
                546
            ],
            "purpose": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "GuestEnterInput": {
            "email": [
                76
            ],
            "firstName": [
                1
            ],
            "lastName": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "AppConfigValueInput": {
            "key": [
                1
            ],
            "value": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "CustomPermissionInput": {
            "name": [
                1
            ],
            "description": [
                1
            ],
            "resources": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "CustomPermissionUpdateInput": {
            "description": [
                1
            ],
            "resources": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "RegistrationSeriesCreateInput": {
            "name": [
                1
            ],
            "maxActiveRegistrations": [
                81
            ],
            "maxActiveWaitlistEntries": [
                81
            ],
            "allowWaitlistWhileRegistered": [
                4
            ],
            "leaveWaitlistsOnRegistration": [
                4
            ],
            "releasePolicy": [
                270
            ],
            "__typename": [
                1
            ]
        },
        "RegistrationSeriesUpdateInput": {
            "name": [
                1
            ],
            "maxActiveRegistrations": [
                81
            ],
            "maxActiveWaitlistEntries": [
                81
            ],
            "allowWaitlistWhileRegistered": [
                4
            ],
            "leaveWaitlistsOnRegistration": [
                4
            ],
            "releasePolicy": [
                270
            ],
            "__typename": [
                1
            ]
        },
        "OrganizationModerationInput": {
            "blockedWords": [
                1
            ],
            "blockedSubstrings": [
                1
            ],
            "__typename": [
                1
            ]
        },
        "Subscription": {
            "validationProgress": [
                343,
                {
                    "jobId": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "validationEvents": [
                345,
                {
                    "jobId": [
                        546,
                        "ID!"
                    ]
                }
            ],
            "journalEntryAdded": [
                438,
                {
                    "filters": [
                        567
                    ]
                }
            ],
            "presenceUserConnected": [
                475
            ],
            "presenceUserDisconnected": [
                477
            ],
            "__typename": [
                1
            ]
        }
    }
}