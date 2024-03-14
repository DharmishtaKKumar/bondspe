.class public final synthetic Lio/sentry/NoOpSentryExecutorService$$ExternalSyntheticLambda0;
.super Ljava/lang/Object;

# interfaces
.implements Ljava/util/concurrent/Callable;


# static fields
.field public static final synthetic INSTANCE:Lio/sentry/NoOpSentryExecutorService$$ExternalSyntheticLambda0;


# direct methods
.method static synthetic constructor <clinit>()V
    .locals 1

    new-instance v0, Lio/sentry/NoOpSentryExecutorService$$ExternalSyntheticLambda0;

    invoke-direct {v0}, Lio/sentry/NoOpSentryExecutorService$$ExternalSyntheticLambda0;-><init>()V

    sput-object v0, Lio/sentry/NoOpSentryExecutorService$$ExternalSyntheticLambda0;->INSTANCE:Lio/sentry/NoOpSentryExecutorService$$ExternalSyntheticLambda0;

    return-void
.end method

.method private synthetic constructor <init>()V
    .locals 0

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public final call()Ljava/lang/Object;
    .locals 1

    invoke-static {}, Lio/sentry/NoOpSentryExecutorService;->lambda$schedule$1()Ljava/lang/Object;

    move-result-object v0

    return-object v0
.end method
