.class public Lexpo/modules/adapters/react/ModuleRegistryAdapter;
.super Ljava/lang/Object;
.source "ModuleRegistryAdapter.java"

# interfaces
.implements Lcom/facebook/react/ReactPackage;


# instance fields
.field protected mModuleRegistryProvider:Lexpo/modules/adapters/react/ReactModuleRegistryProvider;

.field protected mModulesProvider:Lexpo/modules/kotlin/ModulesProvider;

.field private mModulesProxy:Lexpo/modules/adapters/react/NativeModulesProxy;

.field protected mReactAdapterPackage:Lexpo/modules/adapters/react/ReactAdapterPackage;

.field private mWrapperDelegateHolders:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Lexpo/modules/kotlin/views/ViewWrapperDelegateHolder;",
            ">;"
        }
    .end annotation
.end field


# direct methods
.method public constructor <init>(Lexpo/modules/adapters/react/ReactModuleRegistryProvider;)V
    .locals 1

    .line 38
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 29
    new-instance v0, Lexpo/modules/adapters/react/ReactAdapterPackage;

    invoke-direct {v0}, Lexpo/modules/adapters/react/ReactAdapterPackage;-><init>()V

    iput-object v0, p0, Lexpo/modules/adapters/react/ModuleRegistryAdapter;->mReactAdapterPackage:Lexpo/modules/adapters/react/ReactAdapterPackage;

    const/4 v0, 0x0

    .line 32
    iput-object v0, p0, Lexpo/modules/adapters/react/ModuleRegistryAdapter;->mWrapperDelegateHolders:Ljava/util/List;

    .line 39
    iput-object p1, p0, Lexpo/modules/adapters/react/ModuleRegistryAdapter;->mModuleRegistryProvider:Lexpo/modules/adapters/react/ReactModuleRegistryProvider;

    return-void
.end method

.method public constructor <init>(Lexpo/modules/adapters/react/ReactModuleRegistryProvider;Lexpo/modules/kotlin/ModulesProvider;)V
    .locals 1

    .line 42
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 29
    new-instance v0, Lexpo/modules/adapters/react/ReactAdapterPackage;

    invoke-direct {v0}, Lexpo/modules/adapters/react/ReactAdapterPackage;-><init>()V

    iput-object v0, p0, Lexpo/modules/adapters/react/ModuleRegistryAdapter;->mReactAdapterPackage:Lexpo/modules/adapters/react/ReactAdapterPackage;

    const/4 v0, 0x0

    .line 32
    iput-object v0, p0, Lexpo/modules/adapters/react/ModuleRegistryAdapter;->mWrapperDelegateHolders:Ljava/util/List;

    .line 43
    iput-object p1, p0, Lexpo/modules/adapters/react/ModuleRegistryAdapter;->mModuleRegistryProvider:Lexpo/modules/adapters/react/ReactModuleRegistryProvider;

    .line 44
    iput-object p2, p0, Lexpo/modules/adapters/react/ModuleRegistryAdapter;->mModulesProvider:Lexpo/modules/kotlin/ModulesProvider;

    return-void
.end method

.method public constructor <init>(Ljava/util/List;)V
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "Lexpo/modules/core/interfaces/Package;",
            ">;)V"
        }
    .end annotation

    .line 34
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 29
    new-instance v0, Lexpo/modules/adapters/react/ReactAdapterPackage;

    invoke-direct {v0}, Lexpo/modules/adapters/react/ReactAdapterPackage;-><init>()V

    iput-object v0, p0, Lexpo/modules/adapters/react/ModuleRegistryAdapter;->mReactAdapterPackage:Lexpo/modules/adapters/react/ReactAdapterPackage;

    const/4 v0, 0x0

    .line 32
    iput-object v0, p0, Lexpo/modules/adapters/react/ModuleRegistryAdapter;->mWrapperDelegateHolders:Ljava/util/List;

    .line 35
    new-instance v1, Lexpo/modules/adapters/react/ReactModuleRegistryProvider;

    invoke-direct {v1, p1, v0}, Lexpo/modules/adapters/react/ReactModuleRegistryProvider;-><init>(Ljava/util/List;Ljava/util/List;)V

    iput-object v1, p0, Lexpo/modules/adapters/react/ModuleRegistryAdapter;->mModuleRegistryProvider:Lexpo/modules/adapters/react/ReactModuleRegistryProvider;

    return-void
.end method

.method private createNativeModulesProxy(Lcom/facebook/react/bridge/ReactApplicationContext;Lexpo/modules/core/ModuleRegistry;)Lexpo/modules/adapters/react/NativeModulesProxy;
    .locals 2

    .line 109
    iget-object v0, p0, Lexpo/modules/adapters/react/ModuleRegistryAdapter;->mModulesProvider:Lexpo/modules/kotlin/ModulesProvider;

    if-eqz v0, :cond_0

    .line 110
    new-instance v0, Lexpo/modules/adapters/react/NativeModulesProxy;

    iget-object v1, p0, Lexpo/modules/adapters/react/ModuleRegistryAdapter;->mModulesProvider:Lexpo/modules/kotlin/ModulesProvider;

    invoke-direct {v0, p1, p2, v1}, Lexpo/modules/adapters/react/NativeModulesProxy;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;Lexpo/modules/core/ModuleRegistry;Lexpo/modules/kotlin/ModulesProvider;)V

    return-object v0

    .line 112
    :cond_0
    new-instance v0, Lexpo/modules/adapters/react/NativeModulesProxy;

    invoke-direct {v0, p1, p2}, Lexpo/modules/adapters/react/NativeModulesProxy;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;Lexpo/modules/core/ModuleRegistry;)V

    return-object v0
.end method


# virtual methods
.method public createNativeModules(Lcom/facebook/react/bridge/ReactApplicationContext;)Ljava/util/List;
    .locals 3
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/facebook/react/bridge/ReactApplicationContext;",
            ")",
            "Ljava/util/List<",
            "Lcom/facebook/react/bridge/NativeModule;",
            ">;"
        }
    .end annotation

    .line 49
    iget-object v0, p0, Lexpo/modules/adapters/react/ModuleRegistryAdapter;->mModuleRegistryProvider:Lexpo/modules/adapters/react/ReactModuleRegistryProvider;

    invoke-virtual {v0, p1}, Lexpo/modules/adapters/react/ReactModuleRegistryProvider;->get(Landroid/content/Context;)Lexpo/modules/core/ModuleRegistry;

    move-result-object v0

    .line 51
    iget-object v1, p0, Lexpo/modules/adapters/react/ModuleRegistryAdapter;->mReactAdapterPackage:Lexpo/modules/adapters/react/ReactAdapterPackage;

    invoke-virtual {v1, p1}, Lexpo/modules/adapters/react/ReactAdapterPackage;->createInternalModules(Landroid/content/Context;)Ljava/util/List;

    move-result-object v1

    invoke-interface {v1}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    move-result-object v1

    :goto_0
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    move-result v2

    if-eqz v2, :cond_0

    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    move-result-object v2

    check-cast v2, Lexpo/modules/core/interfaces/InternalModule;

    .line 52
    invoke-virtual {v0, v2}, Lexpo/modules/core/ModuleRegistry;->registerInternalModule(Lexpo/modules/core/interfaces/InternalModule;)V

    goto :goto_0

    .line 55
    :cond_0
    invoke-virtual {p0, p1, v0}, Lexpo/modules/adapters/react/ModuleRegistryAdapter;->getNativeModulesFromModuleRegistry(Lcom/facebook/react/bridge/ReactApplicationContext;Lexpo/modules/core/ModuleRegistry;)Ljava/util/List;

    move-result-object p1

    .line 56
    iget-object v0, p0, Lexpo/modules/adapters/react/ModuleRegistryAdapter;->mWrapperDelegateHolders:Ljava/util/List;

    if-eqz v0, :cond_1

    .line 57
    iget-object v0, p0, Lexpo/modules/adapters/react/ModuleRegistryAdapter;->mModulesProxy:Lexpo/modules/adapters/react/NativeModulesProxy;

    invoke-virtual {v0}, Lexpo/modules/adapters/react/NativeModulesProxy;->getKotlinInteropModuleRegistry()Lexpo/modules/kotlin/KotlinInteropModuleRegistry;

    move-result-object v0

    .line 58
    iget-object v1, p0, Lexpo/modules/adapters/react/ModuleRegistryAdapter;->mWrapperDelegateHolders:Ljava/util/List;

    invoke-virtual {v0, v1}, Lexpo/modules/kotlin/KotlinInteropModuleRegistry;->updateModuleHoldersInViewManagers(Ljava/util/List;)V

    :cond_1
    return-object p1
.end method

.method public createViewManagers(Lcom/facebook/react/bridge/ReactApplicationContext;)Ljava/util/List;
    .locals 4
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/facebook/react/bridge/ReactApplicationContext;",
            ")",
            "Ljava/util/List<",
            "Lcom/facebook/react/uimanager/ViewManager;",
            ">;"
        }
    .end annotation

    .line 84
    new-instance v0, Ljava/util/ArrayList;

    iget-object v1, p0, Lexpo/modules/adapters/react/ModuleRegistryAdapter;->mModuleRegistryProvider:Lexpo/modules/adapters/react/ReactModuleRegistryProvider;

    invoke-virtual {v1, p1}, Lexpo/modules/adapters/react/ReactModuleRegistryProvider;->getReactViewManagers(Lcom/facebook/react/bridge/ReactApplicationContext;)Ljava/util/Collection;

    move-result-object v1

    invoke-direct {v0, v1}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 86
    iget-object v1, p0, Lexpo/modules/adapters/react/ModuleRegistryAdapter;->mModuleRegistryProvider:Lexpo/modules/adapters/react/ReactModuleRegistryProvider;

    invoke-virtual {v1, p1}, Lexpo/modules/adapters/react/ReactModuleRegistryProvider;->getViewManagers(Landroid/content/Context;)Ljava/util/Collection;

    move-result-object p1

    invoke-interface {p1}, Ljava/util/Collection;->iterator()Ljava/util/Iterator;

    move-result-object p1

    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    move-result v1

    if-eqz v1, :cond_2

    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    move-result-object v1

    check-cast v1, Lexpo/modules/core/ViewManager;

    .line 87
    sget-object v2, Lexpo/modules/adapters/react/ModuleRegistryAdapter$1;->$SwitchMap$expo$modules$core$ViewManager$ViewManagerType:[I

    invoke-virtual {v1}, Lexpo/modules/core/ViewManager;->getViewManagerType()Lexpo/modules/core/ViewManager$ViewManagerType;

    move-result-object v3

    invoke-virtual {v3}, Lexpo/modules/core/ViewManager$ViewManagerType;->ordinal()I

    move-result v3

    aget v2, v2, v3

    const/4 v3, 0x1

    if-eq v2, v3, :cond_1

    const/4 v3, 0x2

    if-eq v2, v3, :cond_0

    goto :goto_0

    .line 92
    :cond_0
    new-instance v2, Lexpo/modules/adapters/react/views/SimpleViewManagerAdapter;

    invoke-direct {v2, v1}, Lexpo/modules/adapters/react/views/SimpleViewManagerAdapter;-><init>(Lexpo/modules/core/ViewManager;)V

    invoke-interface {v0, v2}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    goto :goto_0

    .line 89
    :cond_1
    new-instance v2, Lexpo/modules/adapters/react/views/ViewGroupManagerAdapter;

    invoke-direct {v2, v1}, Lexpo/modules/adapters/react/views/ViewGroupManagerAdapter;-><init>(Lexpo/modules/core/ViewManager;)V

    invoke-interface {v0, v2}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    goto :goto_0

    .line 98
    :cond_2
    iget-object p1, p0, Lexpo/modules/adapters/react/ModuleRegistryAdapter;->mModulesProxy:Lexpo/modules/adapters/react/NativeModulesProxy;

    invoke-static {p1}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    check-cast p1, Lexpo/modules/adapters/react/NativeModulesProxy;

    .line 99
    invoke-virtual {p1}, Lexpo/modules/adapters/react/NativeModulesProxy;->getKotlinInteropModuleRegistry()Lexpo/modules/kotlin/KotlinInteropModuleRegistry;

    move-result-object p1

    .line 100
    invoke-virtual {p1}, Lexpo/modules/kotlin/KotlinInteropModuleRegistry;->exportViewManagers()Ljava/util/List;

    move-result-object v1

    .line 102
    invoke-virtual {p1, v1}, Lexpo/modules/kotlin/KotlinInteropModuleRegistry;->extractViewManagersDelegateHolders(Ljava/util/List;)Ljava/util/List;

    move-result-object p1

    iput-object p1, p0, Lexpo/modules/adapters/react/ModuleRegistryAdapter;->mWrapperDelegateHolders:Ljava/util/List;

    .line 103
    invoke-interface {v0, v1}, Ljava/util/List;->addAll(Ljava/util/Collection;)Z

    return-object v0
.end method

.method protected getNativeModulesFromModuleRegistry(Lcom/facebook/react/bridge/ReactApplicationContext;Lexpo/modules/core/ModuleRegistry;)Ljava/util/List;
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/facebook/react/bridge/ReactApplicationContext;",
            "Lexpo/modules/core/ModuleRegistry;",
            ")",
            "Ljava/util/List<",
            "Lcom/facebook/react/bridge/NativeModule;",
            ">;"
        }
    .end annotation

    .line 65
    new-instance v0, Ljava/util/ArrayList;

    const/4 v1, 0x2

    invoke-direct {v0, v1}, Ljava/util/ArrayList;-><init>(I)V

    .line 67
    invoke-direct {p0, p1, p2}, Lexpo/modules/adapters/react/ModuleRegistryAdapter;->createNativeModulesProxy(Lcom/facebook/react/bridge/ReactApplicationContext;Lexpo/modules/core/ModuleRegistry;)Lexpo/modules/adapters/react/NativeModulesProxy;

    move-result-object v1

    iput-object v1, p0, Lexpo/modules/adapters/react/ModuleRegistryAdapter;->mModulesProxy:Lexpo/modules/adapters/react/NativeModulesProxy;

    .line 68
    invoke-interface {v0, v1}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 71
    new-instance v1, Lexpo/modules/adapters/react/ModuleRegistryReadyNotifier;

    invoke-direct {v1, p2}, Lexpo/modules/adapters/react/ModuleRegistryReadyNotifier;-><init>(Lexpo/modules/core/ModuleRegistry;)V

    invoke-interface {v0, v1}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 73
    const-class v1, Lexpo/modules/adapters/react/ReactPackagesProvider;

    invoke-virtual {p2, v1}, Lexpo/modules/core/ModuleRegistry;->getModule(Ljava/lang/Class;)Ljava/lang/Object;

    move-result-object p2

    check-cast p2, Lexpo/modules/adapters/react/ReactPackagesProvider;

    .line 74
    invoke-virtual {p2}, Lexpo/modules/adapters/react/ReactPackagesProvider;->getReactPackages()Ljava/util/Collection;

    move-result-object p2

    invoke-interface {p2}, Ljava/util/Collection;->iterator()Ljava/util/Iterator;

    move-result-object p2

    :goto_0
    invoke-interface {p2}, Ljava/util/Iterator;->hasNext()Z

    move-result v1

    if-eqz v1, :cond_0

    invoke-interface {p2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    move-result-object v1

    check-cast v1, Lcom/facebook/react/ReactPackage;

    .line 75
    invoke-interface {v1, p1}, Lcom/facebook/react/ReactPackage;->createNativeModules(Lcom/facebook/react/bridge/ReactApplicationContext;)Ljava/util/List;

    move-result-object v1

    invoke-interface {v0, v1}, Ljava/util/List;->addAll(Ljava/util/Collection;)Z

    goto :goto_0

    :cond_0
    return-object v0
.end method
