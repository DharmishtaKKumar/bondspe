.class public final synthetic Lcom/google/common/collect/ImmutableListMultimap$$ExternalSyntheticLambda8;
.super Ljava/lang/Object;

# interfaces
.implements Ljava/util/function/Supplier;


# static fields
.field public static final synthetic INSTANCE:Lcom/google/common/collect/ImmutableListMultimap$$ExternalSyntheticLambda8;


# direct methods
.method static synthetic constructor <clinit>()V
    .locals 1

    new-instance v0, Lcom/google/common/collect/ImmutableListMultimap$$ExternalSyntheticLambda8;

    invoke-direct {v0}, Lcom/google/common/collect/ImmutableListMultimap$$ExternalSyntheticLambda8;-><init>()V

    sput-object v0, Lcom/google/common/collect/ImmutableListMultimap$$ExternalSyntheticLambda8;->INSTANCE:Lcom/google/common/collect/ImmutableListMultimap$$ExternalSyntheticLambda8;

    return-void
.end method

.method private synthetic constructor <init>()V
    .locals 0

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public final get()Ljava/lang/Object;
    .locals 1

    invoke-static {}, Lcom/google/common/collect/ImmutableListMultimap;->builder()Lcom/google/common/collect/ImmutableListMultimap$Builder;

    move-result-object v0

    return-object v0
.end method
