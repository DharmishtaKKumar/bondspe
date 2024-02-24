.class public final synthetic Lio/sentry/transport/RateLimiter$$ExternalSyntheticLambda1;
.super Ljava/lang/Object;

# interfaces
.implements Lio/sentry/util/HintUtils$SentryConsumer;


# static fields
.field public static final synthetic INSTANCE:Lio/sentry/transport/RateLimiter$$ExternalSyntheticLambda1;


# direct methods
.method static synthetic constructor <clinit>()V
    .locals 1

    new-instance v0, Lio/sentry/transport/RateLimiter$$ExternalSyntheticLambda1;

    invoke-direct {v0}, Lio/sentry/transport/RateLimiter$$ExternalSyntheticLambda1;-><init>()V

    sput-object v0, Lio/sentry/transport/RateLimiter$$ExternalSyntheticLambda1;->INSTANCE:Lio/sentry/transport/RateLimiter$$ExternalSyntheticLambda1;

    return-void
.end method

.method private synthetic constructor <init>()V
    .locals 0

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public final accept(Ljava/lang/Object;)V
    .locals 0

    check-cast p1, Lio/sentry/hints/SubmissionResult;

    invoke-static {p1}, Lio/sentry/transport/RateLimiter;->lambda$markHintWhenSendingFailed$0(Lio/sentry/hints/SubmissionResult;)V

    return-void
.end method
