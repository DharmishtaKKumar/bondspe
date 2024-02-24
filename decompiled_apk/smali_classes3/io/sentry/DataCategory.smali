.class public final enum Lio/sentry/DataCategory;
.super Ljava/lang/Enum;
.source "DataCategory.java"


# annotations
.annotation system Ldalvik/annotation/Signature;
    value = {
        "Ljava/lang/Enum<",
        "Lio/sentry/DataCategory;",
        ">;"
    }
.end annotation


# static fields
.field private static final synthetic $VALUES:[Lio/sentry/DataCategory;

.field public static final enum All:Lio/sentry/DataCategory;

.field public static final enum Attachment:Lio/sentry/DataCategory;

.field public static final enum Default:Lio/sentry/DataCategory;

.field public static final enum Error:Lio/sentry/DataCategory;

.field public static final enum Security:Lio/sentry/DataCategory;

.field public static final enum Session:Lio/sentry/DataCategory;

.field public static final enum Transaction:Lio/sentry/DataCategory;

.field public static final enum Unknown:Lio/sentry/DataCategory;

.field public static final enum UserReport:Lio/sentry/DataCategory;


# instance fields
.field private final category:Ljava/lang/String;


# direct methods
.method static constructor <clinit>()V
    .locals 16

    .line 8
    new-instance v0, Lio/sentry/DataCategory;

    const-string v1, "All"

    const/4 v2, 0x0

    const-string v3, "__all__"

    invoke-direct {v0, v1, v2, v3}, Lio/sentry/DataCategory;-><init>(Ljava/lang/String;ILjava/lang/String;)V

    sput-object v0, Lio/sentry/DataCategory;->All:Lio/sentry/DataCategory;

    .line 9
    new-instance v1, Lio/sentry/DataCategory;

    const-string v3, "Default"

    const/4 v4, 0x1

    const-string v5, "default"

    invoke-direct {v1, v3, v4, v5}, Lio/sentry/DataCategory;-><init>(Ljava/lang/String;ILjava/lang/String;)V

    sput-object v1, Lio/sentry/DataCategory;->Default:Lio/sentry/DataCategory;

    .line 10
    new-instance v3, Lio/sentry/DataCategory;

    const-string v5, "Error"

    const/4 v6, 0x2

    const-string v7, "error"

    invoke-direct {v3, v5, v6, v7}, Lio/sentry/DataCategory;-><init>(Ljava/lang/String;ILjava/lang/String;)V

    sput-object v3, Lio/sentry/DataCategory;->Error:Lio/sentry/DataCategory;

    .line 11
    new-instance v5, Lio/sentry/DataCategory;

    const-string v7, "Session"

    const/4 v8, 0x3

    const-string v9, "session"

    invoke-direct {v5, v7, v8, v9}, Lio/sentry/DataCategory;-><init>(Ljava/lang/String;ILjava/lang/String;)V

    sput-object v5, Lio/sentry/DataCategory;->Session:Lio/sentry/DataCategory;

    .line 12
    new-instance v7, Lio/sentry/DataCategory;

    const-string v9, "Attachment"

    const/4 v10, 0x4

    const-string v11, "attachment"

    invoke-direct {v7, v9, v10, v11}, Lio/sentry/DataCategory;-><init>(Ljava/lang/String;ILjava/lang/String;)V

    sput-object v7, Lio/sentry/DataCategory;->Attachment:Lio/sentry/DataCategory;

    .line 13
    new-instance v9, Lio/sentry/DataCategory;

    const-string v11, "Transaction"

    const/4 v12, 0x5

    const-string v13, "transaction"

    invoke-direct {v9, v11, v12, v13}, Lio/sentry/DataCategory;-><init>(Ljava/lang/String;ILjava/lang/String;)V

    sput-object v9, Lio/sentry/DataCategory;->Transaction:Lio/sentry/DataCategory;

    .line 14
    new-instance v11, Lio/sentry/DataCategory;

    const-string v13, "Security"

    const/4 v14, 0x6

    const-string v15, "security"

    invoke-direct {v11, v13, v14, v15}, Lio/sentry/DataCategory;-><init>(Ljava/lang/String;ILjava/lang/String;)V

    sput-object v11, Lio/sentry/DataCategory;->Security:Lio/sentry/DataCategory;

    .line 15
    new-instance v13, Lio/sentry/DataCategory;

    const-string v15, "UserReport"

    const/4 v14, 0x7

    const-string v12, "user_report"

    invoke-direct {v13, v15, v14, v12}, Lio/sentry/DataCategory;-><init>(Ljava/lang/String;ILjava/lang/String;)V

    sput-object v13, Lio/sentry/DataCategory;->UserReport:Lio/sentry/DataCategory;

    .line 16
    new-instance v12, Lio/sentry/DataCategory;

    const-string v15, "Unknown"

    const/16 v14, 0x8

    const-string v10, "unknown"

    invoke-direct {v12, v15, v14, v10}, Lio/sentry/DataCategory;-><init>(Ljava/lang/String;ILjava/lang/String;)V

    sput-object v12, Lio/sentry/DataCategory;->Unknown:Lio/sentry/DataCategory;

    const/16 v10, 0x9

    new-array v10, v10, [Lio/sentry/DataCategory;

    aput-object v0, v10, v2

    aput-object v1, v10, v4

    aput-object v3, v10, v6

    aput-object v5, v10, v8

    const/4 v0, 0x4

    aput-object v7, v10, v0

    const/4 v0, 0x5

    aput-object v9, v10, v0

    const/4 v0, 0x6

    aput-object v11, v10, v0

    const/4 v0, 0x7

    aput-object v13, v10, v0

    aput-object v12, v10, v14

    .line 6
    sput-object v10, Lio/sentry/DataCategory;->$VALUES:[Lio/sentry/DataCategory;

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

    .line 20
    invoke-direct {p0, p1, p2}, Ljava/lang/Enum;-><init>(Ljava/lang/String;I)V

    .line 21
    iput-object p3, p0, Lio/sentry/DataCategory;->category:Ljava/lang/String;

    return-void
.end method

.method public static valueOf(Ljava/lang/String;)Lio/sentry/DataCategory;
    .locals 1

    .line 6
    const-class v0, Lio/sentry/DataCategory;

    invoke-static {v0, p0}, Ljava/lang/Enum;->valueOf(Ljava/lang/Class;Ljava/lang/String;)Ljava/lang/Enum;

    move-result-object p0

    check-cast p0, Lio/sentry/DataCategory;

    return-object p0
.end method

.method public static values()[Lio/sentry/DataCategory;
    .locals 1

    .line 6
    sget-object v0, Lio/sentry/DataCategory;->$VALUES:[Lio/sentry/DataCategory;

    invoke-virtual {v0}, [Lio/sentry/DataCategory;->clone()Ljava/lang/Object;

    move-result-object v0

    check-cast v0, [Lio/sentry/DataCategory;

    return-object v0
.end method


# virtual methods
.method public getCategory()Ljava/lang/String;
    .locals 1

    .line 25
    iget-object v0, p0, Lio/sentry/DataCategory;->category:Ljava/lang/String;

    return-object v0
.end method
