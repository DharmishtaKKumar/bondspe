.class public final synthetic Lio/sentry/JsonObjectDeserializer$$ExternalSyntheticLambda3;
.super Ljava/lang/Object;

# interfaces
.implements Lio/sentry/JsonObjectDeserializer$NextValue;


# static fields
.field public static final synthetic INSTANCE:Lio/sentry/JsonObjectDeserializer$$ExternalSyntheticLambda3;


# direct methods
.method static synthetic constructor <clinit>()V
    .locals 1

    new-instance v0, Lio/sentry/JsonObjectDeserializer$$ExternalSyntheticLambda3;

    invoke-direct {v0}, Lio/sentry/JsonObjectDeserializer$$ExternalSyntheticLambda3;-><init>()V

    sput-object v0, Lio/sentry/JsonObjectDeserializer$$ExternalSyntheticLambda3;->INSTANCE:Lio/sentry/JsonObjectDeserializer$$ExternalSyntheticLambda3;

    return-void
.end method

.method private synthetic constructor <init>()V
    .locals 0

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public final nextValue()Ljava/lang/Object;
    .locals 1

    invoke-static {}, Lio/sentry/JsonObjectDeserializer;->lambda$parse$1()Ljava/lang/Object;

    move-result-object v0

    return-object v0
.end method
