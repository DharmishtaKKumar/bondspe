.class public final synthetic Lio/sentry/android/core/internal/gestures/SentryGestureListener$$ExternalSyntheticLambda4;
.super Ljava/lang/Object;

# interfaces
.implements Lio/sentry/android/core/internal/gestures/ViewTargetSelector;


# static fields
.field public static final synthetic INSTANCE:Lio/sentry/android/core/internal/gestures/SentryGestureListener$$ExternalSyntheticLambda4;


# direct methods
.method static synthetic constructor <clinit>()V
    .locals 1

    new-instance v0, Lio/sentry/android/core/internal/gestures/SentryGestureListener$$ExternalSyntheticLambda4;

    invoke-direct {v0}, Lio/sentry/android/core/internal/gestures/SentryGestureListener$$ExternalSyntheticLambda4;-><init>()V

    sput-object v0, Lio/sentry/android/core/internal/gestures/SentryGestureListener$$ExternalSyntheticLambda4;->INSTANCE:Lio/sentry/android/core/internal/gestures/SentryGestureListener$$ExternalSyntheticLambda4;

    return-void
.end method

.method private synthetic constructor <init>()V
    .locals 0

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public final select(Landroid/view/View;)Z
    .locals 0

    invoke-static {p1}, Lio/sentry/android/core/internal/gestures/SentryGestureListener;->lambda$onSingleTapUp$0(Landroid/view/View;)Z

    move-result p1

    return p1
.end method

.method public synthetic skipChildren()Z
    .locals 1

    invoke-static {p0}, Lio/sentry/android/core/internal/gestures/ViewTargetSelector$-CC;->$default$skipChildren(Lio/sentry/android/core/internal/gestures/ViewTargetSelector;)Z

    move-result v0

    return v0
.end method
