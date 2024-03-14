.class public final enum Lio/sentry/SentryItemType;
.super Ljava/lang/Enum;
.source "SentryItemType.java"

# interfaces
.implements Lio/sentry/JsonSerializable;


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lio/sentry/SentryItemType$Deserializer;
    }
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Ljava/lang/Enum<",
        "Lio/sentry/SentryItemType;",
        ">;",
        "Lio/sentry/JsonSerializable;"
    }
.end annotation


# static fields
.field private static final synthetic $VALUES:[Lio/sentry/SentryItemType;

.field public static final enum Attachment:Lio/sentry/SentryItemType;

.field public static final enum ClientReport:Lio/sentry/SentryItemType;

.field public static final enum Event:Lio/sentry/SentryItemType;

.field public static final enum Profile:Lio/sentry/SentryItemType;

.field public static final enum Session:Lio/sentry/SentryItemType;

.field public static final enum Transaction:Lio/sentry/SentryItemType;

.field public static final enum Unknown:Lio/sentry/SentryItemType;

.field public static final enum UserFeedback:Lio/sentry/SentryItemType;


# instance fields
.field private final itemType:Ljava/lang/String;


# direct methods
.method static constructor <clinit>()V
    .locals 16

    .line 12
    new-instance v0, Lio/sentry/SentryItemType;

    const-string v1, "Session"

    const/4 v2, 0x0

    const-string v3, "session"

    invoke-direct {v0, v1, v2, v3}, Lio/sentry/SentryItemType;-><init>(Ljava/lang/String;ILjava/lang/String;)V

    sput-object v0, Lio/sentry/SentryItemType;->Session:Lio/sentry/SentryItemType;

    .line 13
    new-instance v1, Lio/sentry/SentryItemType;

    const-string v3, "Event"

    const/4 v4, 0x1

    const-string v5, "event"

    invoke-direct {v1, v3, v4, v5}, Lio/sentry/SentryItemType;-><init>(Ljava/lang/String;ILjava/lang/String;)V

    sput-object v1, Lio/sentry/SentryItemType;->Event:Lio/sentry/SentryItemType;

    .line 14
    new-instance v3, Lio/sentry/SentryItemType;

    const-string v5, "UserFeedback"

    const/4 v6, 0x2

    const-string v7, "user_report"

    invoke-direct {v3, v5, v6, v7}, Lio/sentry/SentryItemType;-><init>(Ljava/lang/String;ILjava/lang/String;)V

    sput-object v3, Lio/sentry/SentryItemType;->UserFeedback:Lio/sentry/SentryItemType;

    .line 15
    new-instance v5, Lio/sentry/SentryItemType;

    const-string v7, "Attachment"

    const/4 v8, 0x3

    const-string v9, "attachment"

    invoke-direct {v5, v7, v8, v9}, Lio/sentry/SentryItemType;-><init>(Ljava/lang/String;ILjava/lang/String;)V

    sput-object v5, Lio/sentry/SentryItemType;->Attachment:Lio/sentry/SentryItemType;

    .line 16
    new-instance v7, Lio/sentry/SentryItemType;

    const-string v9, "Transaction"

    const/4 v10, 0x4

    const-string v11, "transaction"

    invoke-direct {v7, v9, v10, v11}, Lio/sentry/SentryItemType;-><init>(Ljava/lang/String;ILjava/lang/String;)V

    sput-object v7, Lio/sentry/SentryItemType;->Transaction:Lio/sentry/SentryItemType;

    .line 17
    new-instance v9, Lio/sentry/SentryItemType;

    const-string v11, "Profile"

    const/4 v12, 0x5

    const-string v13, "profile"

    invoke-direct {v9, v11, v12, v13}, Lio/sentry/SentryItemType;-><init>(Ljava/lang/String;ILjava/lang/String;)V

    sput-object v9, Lio/sentry/SentryItemType;->Profile:Lio/sentry/SentryItemType;

    .line 18
    new-instance v11, Lio/sentry/SentryItemType;

    const-string v13, "ClientReport"

    const/4 v14, 0x6

    const-string v15, "client_report"

    invoke-direct {v11, v13, v14, v15}, Lio/sentry/SentryItemType;-><init>(Ljava/lang/String;ILjava/lang/String;)V

    sput-object v11, Lio/sentry/SentryItemType;->ClientReport:Lio/sentry/SentryItemType;

    .line 19
    new-instance v13, Lio/sentry/SentryItemType;

    const-string v15, "Unknown"

    const/4 v14, 0x7

    const-string v12, "__unknown__"

    invoke-direct {v13, v15, v14, v12}, Lio/sentry/SentryItemType;-><init>(Ljava/lang/String;ILjava/lang/String;)V

    sput-object v13, Lio/sentry/SentryItemType;->Unknown:Lio/sentry/SentryItemType;

    const/16 v12, 0x8

    new-array v12, v12, [Lio/sentry/SentryItemType;

    aput-object v0, v12, v2

    aput-object v1, v12, v4

    aput-object v3, v12, v6

    aput-object v5, v12, v8

    aput-object v7, v12, v10

    const/4 v0, 0x5

    aput-object v9, v12, v0

    const/4 v0, 0x6

    aput-object v11, v12, v0

    aput-object v13, v12, v14

    .line 10
    sput-object v12, Lio/sentry/SentryItemType;->$VALUES:[Lio/sentry/SentryItemType;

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

    .line 37
    invoke-direct {p0, p1, p2}, Ljava/lang/Enum;-><init>(Ljava/lang/String;I)V

    .line 38
    iput-object p3, p0, Lio/sentry/SentryItemType;->itemType:Ljava/lang/String;

    return-void
.end method

.method public static resolve(Ljava/lang/Object;)Lio/sentry/SentryItemType;
    .locals 1

    .line 24
    instance-of v0, p0, Lio/sentry/SentryEvent;

    if-eqz v0, :cond_0

    .line 25
    sget-object p0, Lio/sentry/SentryItemType;->Event:Lio/sentry/SentryItemType;

    return-object p0

    .line 26
    :cond_0
    instance-of v0, p0, Lio/sentry/protocol/SentryTransaction;

    if-eqz v0, :cond_1

    .line 27
    sget-object p0, Lio/sentry/SentryItemType;->Transaction:Lio/sentry/SentryItemType;

    return-object p0

    .line 28
    :cond_1
    instance-of v0, p0, Lio/sentry/Session;

    if-eqz v0, :cond_2

    .line 29
    sget-object p0, Lio/sentry/SentryItemType;->Session:Lio/sentry/SentryItemType;

    return-object p0

    .line 30
    :cond_2
    instance-of p0, p0, Lio/sentry/clientreport/ClientReport;

    if-eqz p0, :cond_3

    .line 31
    sget-object p0, Lio/sentry/SentryItemType;->ClientReport:Lio/sentry/SentryItemType;

    return-object p0

    .line 33
    :cond_3
    sget-object p0, Lio/sentry/SentryItemType;->Attachment:Lio/sentry/SentryItemType;

    return-object p0
.end method

.method public static valueOf(Ljava/lang/String;)Lio/sentry/SentryItemType;
    .locals 1

    .line 10
    const-class v0, Lio/sentry/SentryItemType;

    invoke-static {v0, p0}, Ljava/lang/Enum;->valueOf(Ljava/lang/Class;Ljava/lang/String;)Ljava/lang/Enum;

    move-result-object p0

    check-cast p0, Lio/sentry/SentryItemType;

    return-object p0
.end method

.method public static valueOfLabel(Ljava/lang/String;)Lio/sentry/SentryItemType;
    .locals 5

    .line 46
    invoke-static {}, Lio/sentry/SentryItemType;->values()[Lio/sentry/SentryItemType;

    move-result-object v0

    array-length v1, v0

    const/4 v2, 0x0

    :goto_0
    if-ge v2, v1, :cond_1

    aget-object v3, v0, v2

    .line 47
    iget-object v4, v3, Lio/sentry/SentryItemType;->itemType:Ljava/lang/String;

    invoke-virtual {v4, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v4

    if-eqz v4, :cond_0

    return-object v3

    :cond_0
    add-int/lit8 v2, v2, 0x1

    goto :goto_0

    .line 51
    :cond_1
    sget-object p0, Lio/sentry/SentryItemType;->Unknown:Lio/sentry/SentryItemType;

    return-object p0
.end method

.method public static values()[Lio/sentry/SentryItemType;
    .locals 1

    .line 10
    sget-object v0, Lio/sentry/SentryItemType;->$VALUES:[Lio/sentry/SentryItemType;

    invoke-virtual {v0}, [Lio/sentry/SentryItemType;->clone()Ljava/lang/Object;

    move-result-object v0

    check-cast v0, [Lio/sentry/SentryItemType;

    return-object v0
.end method


# virtual methods
.method public getItemType()Ljava/lang/String;
    .locals 1

    .line 42
    iget-object v0, p0, Lio/sentry/SentryItemType;->itemType:Ljava/lang/String;

    return-object v0
.end method

.method public serialize(Lio/sentry/JsonObjectWriter;Lio/sentry/ILogger;)V
    .locals 0
    .annotation system Ldalvik/annotation/Throws;
        value = {
            Ljava/io/IOException;
        }
    .end annotation

    .line 57
    iget-object p2, p0, Lio/sentry/SentryItemType;->itemType:Ljava/lang/String;

    invoke-virtual {p1, p2}, Lio/sentry/JsonObjectWriter;->value(Ljava/lang/String;)Lio/sentry/vendor/gson/stream/JsonWriter;

    return-void
.end method
