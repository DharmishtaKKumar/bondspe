.class public final synthetic Lio/sentry/SentryClient$$ExternalSyntheticLambda1;
.super Ljava/lang/Object;

# interfaces
.implements Lio/sentry/Scope$IWithSession;


# static fields
.field public static final synthetic INSTANCE:Lio/sentry/SentryClient$$ExternalSyntheticLambda1;


# direct methods
.method static synthetic constructor <clinit>()V
    .locals 1

    new-instance v0, Lio/sentry/SentryClient$$ExternalSyntheticLambda1;

    invoke-direct {v0}, Lio/sentry/SentryClient$$ExternalSyntheticLambda1;-><init>()V

    sput-object v0, Lio/sentry/SentryClient$$ExternalSyntheticLambda1;->INSTANCE:Lio/sentry/SentryClient$$ExternalSyntheticLambda1;

    return-void
.end method

.method private synthetic constructor <init>()V
    .locals 0

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public final accept(Lio/sentry/Session;)V
    .locals 0

    invoke-static {p1}, Lio/sentry/SentryClient;->lambda$captureEvent$0(Lio/sentry/Session;)V

    return-void
.end method
