.class public final synthetic Lio/invertase/firebase/dynamiclinks/ReactNativeFirebaseDynamicLinksModule$$ExternalSyntheticLambda6;
.super Ljava/lang/Object;

# interfaces
.implements Ljava/util/concurrent/Callable;


# instance fields
.field public final synthetic f$0:Lio/invertase/firebase/dynamiclinks/ReactNativeFirebaseDynamicLinksModule;

.field public final synthetic f$1:Lcom/facebook/react/bridge/ReadableMap;

.field public final synthetic f$2:Ljava/lang/String;


# direct methods
.method public synthetic constructor <init>(Lio/invertase/firebase/dynamiclinks/ReactNativeFirebaseDynamicLinksModule;Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)V
    .locals 0

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Lio/invertase/firebase/dynamiclinks/ReactNativeFirebaseDynamicLinksModule$$ExternalSyntheticLambda6;->f$0:Lio/invertase/firebase/dynamiclinks/ReactNativeFirebaseDynamicLinksModule;

    iput-object p2, p0, Lio/invertase/firebase/dynamiclinks/ReactNativeFirebaseDynamicLinksModule$$ExternalSyntheticLambda6;->f$1:Lcom/facebook/react/bridge/ReadableMap;

    iput-object p3, p0, Lio/invertase/firebase/dynamiclinks/ReactNativeFirebaseDynamicLinksModule$$ExternalSyntheticLambda6;->f$2:Ljava/lang/String;

    return-void
.end method


# virtual methods
.method public final call()Ljava/lang/Object;
    .locals 3

    iget-object v0, p0, Lio/invertase/firebase/dynamiclinks/ReactNativeFirebaseDynamicLinksModule$$ExternalSyntheticLambda6;->f$0:Lio/invertase/firebase/dynamiclinks/ReactNativeFirebaseDynamicLinksModule;

    iget-object v1, p0, Lio/invertase/firebase/dynamiclinks/ReactNativeFirebaseDynamicLinksModule$$ExternalSyntheticLambda6;->f$1:Lcom/facebook/react/bridge/ReadableMap;

    iget-object v2, p0, Lio/invertase/firebase/dynamiclinks/ReactNativeFirebaseDynamicLinksModule$$ExternalSyntheticLambda6;->f$2:Ljava/lang/String;

    invoke-virtual {v0, v1, v2}, Lio/invertase/firebase/dynamiclinks/ReactNativeFirebaseDynamicLinksModule;->lambda$buildShortLink$2$io-invertase-firebase-dynamiclinks-ReactNativeFirebaseDynamicLinksModule(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)Lcom/google/firebase/dynamiclinks/ShortDynamicLink;

    move-result-object v0

    return-object v0
.end method
