.class public final enum Lio/sentry/protocol/TransactionNameSource;
.super Ljava/lang/Enum;
.source "TransactionNameSource.java"


# annotations
.annotation system Ldalvik/annotation/Signature;
    value = {
        "Ljava/lang/Enum<",
        "Lio/sentry/protocol/TransactionNameSource;",
        ">;"
    }
.end annotation


# static fields
.field private static final synthetic $VALUES:[Lio/sentry/protocol/TransactionNameSource;

.field public static final enum COMPONENT:Lio/sentry/protocol/TransactionNameSource;

.field public static final enum CUSTOM:Lio/sentry/protocol/TransactionNameSource;

.field public static final enum ROUTE:Lio/sentry/protocol/TransactionNameSource;

.field public static final enum TASK:Lio/sentry/protocol/TransactionNameSource;

.field public static final enum URL:Lio/sentry/protocol/TransactionNameSource;

.field public static final enum VIEW:Lio/sentry/protocol/TransactionNameSource;


# direct methods
.method static constructor <clinit>()V
    .locals 13

    .line 17
    new-instance v0, Lio/sentry/protocol/TransactionNameSource;

    const-string v1, "CUSTOM"

    const/4 v2, 0x0

    invoke-direct {v0, v1, v2}, Lio/sentry/protocol/TransactionNameSource;-><init>(Ljava/lang/String;I)V

    sput-object v0, Lio/sentry/protocol/TransactionNameSource;->CUSTOM:Lio/sentry/protocol/TransactionNameSource;

    .line 29
    new-instance v1, Lio/sentry/protocol/TransactionNameSource;

    const-string v3, "URL"

    const/4 v4, 0x1

    invoke-direct {v1, v3, v4}, Lio/sentry/protocol/TransactionNameSource;-><init>(Ljava/lang/String;I)V

    sput-object v1, Lio/sentry/protocol/TransactionNameSource;->URL:Lio/sentry/protocol/TransactionNameSource;

    .line 41
    new-instance v3, Lio/sentry/protocol/TransactionNameSource;

    const-string v5, "ROUTE"

    const/4 v6, 0x2

    invoke-direct {v3, v5, v6}, Lio/sentry/protocol/TransactionNameSource;-><init>(Ljava/lang/String;I)V

    sput-object v3, Lio/sentry/protocol/TransactionNameSource;->ROUTE:Lio/sentry/protocol/TransactionNameSource;

    .line 52
    new-instance v5, Lio/sentry/protocol/TransactionNameSource;

    const-string v7, "VIEW"

    const/4 v8, 0x3

    invoke-direct {v5, v7, v8}, Lio/sentry/protocol/TransactionNameSource;-><init>(Ljava/lang/String;I)V

    sput-object v5, Lio/sentry/protocol/TransactionNameSource;->VIEW:Lio/sentry/protocol/TransactionNameSource;

    .line 64
    new-instance v7, Lio/sentry/protocol/TransactionNameSource;

    const-string v9, "COMPONENT"

    const/4 v10, 0x4

    invoke-direct {v7, v9, v10}, Lio/sentry/protocol/TransactionNameSource;-><init>(Ljava/lang/String;I)V

    sput-object v7, Lio/sentry/protocol/TransactionNameSource;->COMPONENT:Lio/sentry/protocol/TransactionNameSource;

    .line 75
    new-instance v9, Lio/sentry/protocol/TransactionNameSource;

    const-string v11, "TASK"

    const/4 v12, 0x5

    invoke-direct {v9, v11, v12}, Lio/sentry/protocol/TransactionNameSource;-><init>(Ljava/lang/String;I)V

    sput-object v9, Lio/sentry/protocol/TransactionNameSource;->TASK:Lio/sentry/protocol/TransactionNameSource;

    const/4 v11, 0x6

    new-array v11, v11, [Lio/sentry/protocol/TransactionNameSource;

    aput-object v0, v11, v2

    aput-object v1, v11, v4

    aput-object v3, v11, v6

    aput-object v5, v11, v8

    aput-object v7, v11, v10

    aput-object v9, v11, v12

    .line 6
    sput-object v11, Lio/sentry/protocol/TransactionNameSource;->$VALUES:[Lio/sentry/protocol/TransactionNameSource;

    return-void
.end method

.method private constructor <init>(Ljava/lang/String;I)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()V"
        }
    .end annotation

    .line 7
    invoke-direct {p0, p1, p2}, Ljava/lang/Enum;-><init>(Ljava/lang/String;I)V

    return-void
.end method

.method public static valueOf(Ljava/lang/String;)Lio/sentry/protocol/TransactionNameSource;
    .locals 1

    .line 6
    const-class v0, Lio/sentry/protocol/TransactionNameSource;

    invoke-static {v0, p0}, Ljava/lang/Enum;->valueOf(Ljava/lang/Class;Ljava/lang/String;)Ljava/lang/Enum;

    move-result-object p0

    check-cast p0, Lio/sentry/protocol/TransactionNameSource;

    return-object p0
.end method

.method public static values()[Lio/sentry/protocol/TransactionNameSource;
    .locals 1

    .line 6
    sget-object v0, Lio/sentry/protocol/TransactionNameSource;->$VALUES:[Lio/sentry/protocol/TransactionNameSource;

    invoke-virtual {v0}, [Lio/sentry/protocol/TransactionNameSource;->clone()Ljava/lang/Object;

    move-result-object v0

    check-cast v0, [Lio/sentry/protocol/TransactionNameSource;

    return-object v0
.end method


# virtual methods
.method public apiName()Ljava/lang/String;
    .locals 2

    .line 84
    invoke-virtual {p0}, Lio/sentry/protocol/TransactionNameSource;->name()Ljava/lang/String;

    move-result-object v0

    sget-object v1, Ljava/util/Locale;->ROOT:Ljava/util/Locale;

    invoke-virtual {v0, v1}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    move-result-object v0

    return-object v0
.end method
