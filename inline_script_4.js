
    var Roblox = Roblox || {};
    Roblox.RealTimeSettings = Roblox.RealTimeSettings ||
        {
            NotificationsEndpoint: "https://realtime-signalr.roblox.com/userhub",
            MaxConnectionTime: "21600000",
            IsEventPublishingEnabled: false,
            IsDisconnectOnSlowConnectionDisabled: true,
            IsSignalRClientTransportRestrictionEnabled: true,
            IsLocalStorageInRealTimeEnabled: true,
            IsDebuggerEnabled: "False",
            IsRealtimeWebAnalyticsEnabled: true,
            IsRealtimeWebAnalyticsConnectionEventsEnabled: false,
            IsRealtimeDurableReplayEnabled: true,
            RealtimeMessageDedupeLruCacheSize: "32",
            IsRealtimeTailLossPollingEnabled: true,
            IsRealtimeTailLossGapDetectionEnabled: true,
            RealtimeTailLossPollingBaseIntervalMs: "30000",
            RealtimeTailLossPollingMaxIntervalMs: "300000",
            RealtimeTailLossPollingBackoffMultiplier: "2",
            RealtimeTailLossPollingRetryMaxAttempts: "3"
        }
    