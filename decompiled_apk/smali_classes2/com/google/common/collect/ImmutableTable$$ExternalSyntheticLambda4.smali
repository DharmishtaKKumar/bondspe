.class public final synthetic Lcom/google/common/collect/ImmutableTable$$ExternalSyntheticLambda4;
.super Ljava/lang/Object;

# interfaces
.implements Ljava/util/function/Function;


# static fields
.field public static final synthetic INSTANCE:Lcom/google/common/collect/ImmutableTable$$ExternalSyntheticLambda4;


# direct methods
.method static synthetic constructor <clinit>()V
    .locals 1

    new-instance v0, Lcom/google/common/collect/ImmutableTable$$ExternalSyntheticLambda4;

    invoke-direct {v0}, Lcom/google/common/collect/ImmutableTable$$ExternalSyntheticLambda4;-><init>()V

    sput-object v0, Lcom/google/common/collect/ImmutableTable$$ExternalSyntheticLambda4;->INSTANCE:Lcom/google/common/collect/ImmutableTable$$ExternalSyntheticLambda4;

    return-void
.end method

.method private synthetic constructor <init>()V
    .locals 0

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public final apply(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    check-cast p1, Lcom/google/common/collect/ImmutableTable$Builder;

    invoke-static {p1}, Lcom/google/common/collect/ImmutableTable;->lambda$toImmutableTable$3(Lcom/google/common/collect/ImmutableTable$Builder;)Lcom/google/common/collect/ImmutableTable;

    move-result-object p1

    return-object p1
.end method
