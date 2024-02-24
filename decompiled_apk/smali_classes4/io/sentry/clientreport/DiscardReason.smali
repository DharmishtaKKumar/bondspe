.class public final enum Lio/sentry/clientreport/DiscardReason;
.super Ljava/lang/Enum;
.source "DiscardReason.java"


# annotations
.annotation system Ldalvik/annotation/Signature;
    value = {
        "Ljava/lang/Enum<",
        "Lio/sentry/clientreport/DiscardReason;",
        ">;"
    }
.end annotation


# static fields
.field private static final synthetic $VALUES:[Lio/sentry/clientreport/DiscardReason;

.field public static final enum BEFORE_SEND:Lio/sentry/clientreport/DiscardReason;

.field public static final enum CACHE_OVERFLOW:Lio/sentry/clientreport/DiscardReason;

.field public static final enum EVENT_PROCESSOR:Lio/sentry/clientreport/DiscardReason;

.field public static final enum NETWORK_ERROR:Lio/sentry/clientreport/DiscardReason;

.field public static final enum QUEUE_OVERFLOW:Lio/sentry/clientreport/DiscardReason;

.field public static final enum RATELIMIT_BACKOFF:Lio/sentry/clientreport/DiscardReason;

.field public static final enum SAMPLE_RATE:Lio/sentry/clientreport/DiscardReason;


# instance fields
.field private final reason:Ljava/lang/String;


# direct methods
.method static constructor <clinit>()V
    .locals 16

    .line 7
    new-instance v0, Lio/sentry/clientreport/DiscardReason;

    const-string v1, "QUEUE_OVERFLOW"

    const/4 v2, 0x0

    const-string v3, "queue_overflow"

    invoke-direct {v0, v1, v2, v3}, Lio/sentry/clientreport/DiscardReason;-><init>(Ljava/lang/String;ILjava/lang/String;)V

    sput-object v0, Lio/sentry/clientreport/DiscardReason;->QUEUE_OVERFLOW:Lio/sentry/clientreport/DiscardReason;

    .line 8
    new-instance v1, Lio/sentry/clientreport/DiscardReason;

    const-string v3, "CACHE_OVERFLOW"

    const/4 v4, 0x1

    const-string v5, "cache_overflow"

    invoke-direct {v1, v3, v4, v5}, Lio/sentry/clientreport/DiscardReason;-><init>(Ljava/lang/String;ILjava/lang/String;)V

    sput-object v1, Lio/sentry/clientreport/DiscardReason;->CACHE_OVERFLOW:Lio/sentry/clientreport/DiscardReason;

    .line 9
    new-instance v3, Lio/sentry/clientreport/DiscardReason;

    const-string v5, "RATELIMIT_BACKOFF"

    const/4 v6, 0x2

    const-string v7, "ratelimit_backoff"

    invoke-direct {v3, v5, v6, v7}, Lio/sentry/clientreport/DiscardReason;-><init>(Ljava/lang/String;ILjava/lang/String;)V

    sput-object v3, Lio/sentry/clientreport/DiscardReason;->RATELIMIT_BACKOFF:Lio/sentry/clientreport/DiscardReason;

    .line 10
    new-instance v5, Lio/sentry/clientreport/DiscardReason;

    const-string v7, "NETWORK_ERROR"

    const/4 v8, 0x3

    const-string v9, "network_error"

    invoke-direct {v5, v7, v8, v9}, Lio/sentry/clientreport/DiscardReason;-><init>(Ljava/lang/String;ILjava/lang/String;)V

    sput-object v5, Lio/sentry/clientreport/DiscardReason;->NETWORK_ERROR:Lio/sentry/clientreport/DiscardReason;

    .line 11
    new-instance v7, Lio/sentry/clientreport/DiscardReason;

    const-string v9, "SAMPLE_RATE"

    const/4 v10, 0x4

    const-string v11, "sample_rate"

    invoke-direct {v7, v9, v10, v11}, Lio/sentry/clientreport/DiscardReason;-><init>(Ljava/lang/String;ILjava/lang/String;)V

    sput-object v7, Lio/sentry/clientreport/DiscardReason;->SAMPLE_RATE:Lio/sentry/clientreport/DiscardReason;

    .line 12
    new-instance v9, Lio/sentry/clientreport/DiscardReason;

    const-string v11, "BEFORE_SEND"

    const/4 v12, 0x5

    const-string v13, "before_send"

    invoke-direct {v9, v11, v12, v13}, Lio/sentry/clientreport/DiscardReason;-><init>(Ljava/lang/String;ILjava/lang/String;)V

    sput-object v9, Lio/sentry/clientreport/DiscardReason;->BEFORE_SEND:Lio/sentry/clientreport/DiscardReason;

    .line 13
    new-instance v11, Lio/sentry/clientreport/DiscardReason;

    const-string v13, "EVENT_PROCESSOR"

    const/4 v14, 0x6

    const-string v15, "event_processor"

    invoke-direct {v11, v13, v14, v15}, Lio/sentry/clientreport/DiscardReason;-><init>(Ljava/lang/String;ILjava/lang/String;)V

    sput-object v11, Lio/sentry/clientreport/DiscardReason;->EVENT_PROCESSOR:Lio/sentry/clientreport/DiscardReason;

    const/4 v13, 0x7

    new-array v13, v13, [Lio/sentry/clientreport/DiscardReason;

    aput-object v0, v13, v2

    aput-object v1, v13, v4

    aput-object v3, v13, v6

    aput-object v5, v13, v8

    aput-object v7, v13, v10

    aput-object v9, v13, v12

    aput-object v11, v13, v14

    .line 5
    sput-object v13, Lio/sentry/clientreport/DiscardReason;->$VALUES:[Lio/sentry/clientreport/DiscardReason;

    return-void
.end method

.method private constructor <init>(Ljava/lang/String;ILjava/lang/String;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            ")V"
        }
    .end annotation

    .line 17
    invoke-direct {p0, p1, p2}, Ljava/lang/Enum;-><init>(Ljava/lang/String;I)V

    .line 18
    iput-object p3, p0, Lio/sentry/clientreport/DiscardReason;->reason:Ljava/lang/String;

    return-void
.end method

.method public static valueOf(Ljava/lang/String;)Lio/sentry/clientreport/DiscardReason;
    .locals 1

    .line 5
    const-class v0, Lio/sentry/clientreport/DiscardReason;

    invoke-static {v0, p0}, Ljava/lang/Enum;->valueOf(Ljava/lang/Class;Ljava/lang/String;)Ljava/lang/Enum;

    move-result-object p0

    check-cast p0, Lio/sentry/clientreport/DiscardReason;

    return-object p0
.end method

.method public static values()[Lio/sentry/clientreport/DiscardReason;
    .locals 1

    .line 5
    sget-object v0, Lio/sentry/clientreport/DiscardReason;->$VALUES:[Lio/sentry/clientreport/DiscardReason;

    invoke-virtual {v0}, [Lio/sentry/clientreport/DiscardReason;->clone()Ljava/lang/Object;

    move-result-object v0

    check-cast v0, [Lio/sentry/clientreport/DiscardReason;

    return-object v0
.end method


# virtual methods
.method public getReason()Ljava/lang/String;
    .locals 1

    .line 22
    iget-object v0, p0, Lio/sentry/clientreport/DiscardReason;->reason:Ljava/lang/String;

    return-object v0
.end method
