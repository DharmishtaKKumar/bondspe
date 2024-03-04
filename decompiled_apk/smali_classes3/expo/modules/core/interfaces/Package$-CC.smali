.class public final synthetic Lexpo/modules/core/interfaces/Package$-CC;
.super Ljava/lang/Object;
.source "Package.java"


# direct methods
.method public static $default$createApplicationLifecycleListeners(Lexpo/modules/core/interfaces/Package;Landroid/content/Context;)Ljava/util/List;
    .locals 0
    .param p0, "_this"    # Lexpo/modules/core/interfaces/Package;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/content/Context;",
            ")",
            "Ljava/util/List<",
            "+",
            "Lexpo/modules/core/interfaces/ApplicationLifecycleListener;",
            ">;"
        }
    .end annotation

    .line 36
    invoke-static {}, Ljava/util/Collections;->emptyList()Ljava/util/List;

    move-result-object p1

    return-object p1
.end method

.method public static $default$createExportedModules(Lexpo/modules/core/interfaces/Package;Landroid/content/Context;)Ljava/util/List;
    .locals 0
    .param p0, "_this"    # Lexpo/modules/core/interfaces/Package;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/content/Context;",
            ")",
            "Ljava/util/List<",
            "+",
            "Lexpo/modules/core/ExportedModule;",
            ">;"
        }
    .end annotation

    .line 18
    invoke-static {}, Ljava/util/Collections;->emptyList()Ljava/util/List;

    move-result-object p1

    return-object p1
.end method

.method public static $default$createInternalModules(Lexpo/modules/core/interfaces/Package;Landroid/content/Context;)Ljava/util/List;
    .locals 0
    .param p0, "_this"    # Lexpo/modules/core/interfaces/Package;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/content/Context;",
            ")",
            "Ljava/util/List<",
            "+",
            "Lexpo/modules/core/interfaces/InternalModule;",
            ">;"
        }
    .end annotation

    .line 14
    invoke-static {}, Ljava/util/Collections;->emptyList()Ljava/util/List;

    move-result-object p1

    return-object p1
.end method

.method public static $default$createReactActivityHandlers(Lexpo/modules/core/interfaces/Package;Landroid/content/Context;)Ljava/util/List;
    .locals 0
    .param p0, "_this"    # Lexpo/modules/core/interfaces/Package;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/content/Context;",
            ")",
            "Ljava/util/List<",
            "+",
            "Lexpo/modules/core/interfaces/ReactActivityHandler;",
            ">;"
        }
    .end annotation

    .line 48
    invoke-static {}, Ljava/util/Collections;->emptyList()Ljava/util/List;

    move-result-object p1

    return-object p1
.end method

.method public static $default$createReactActivityLifecycleListeners(Lexpo/modules/core/interfaces/Package;Landroid/content/Context;)Ljava/util/List;
    .locals 0
    .param p0, "_this"    # Lexpo/modules/core/interfaces/Package;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/content/Context;",
            ")",
            "Ljava/util/List<",
            "+",
            "Lexpo/modules/core/interfaces/ReactActivityLifecycleListener;",
            ">;"
        }
    .end annotation

    .line 44
    invoke-static {}, Ljava/util/Collections;->emptyList()Ljava/util/List;

    move-result-object p1

    return-object p1
.end method

.method public static $default$createReactNativeHostHandlers(Lexpo/modules/core/interfaces/Package;Landroid/content/Context;)Ljava/util/List;
    .locals 0
    .param p0, "_this"    # Lexpo/modules/core/interfaces/Package;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/content/Context;",
            ")",
            "Ljava/util/List<",
            "+",
            "Lexpo/modules/core/interfaces/ReactNativeHostHandler;",
            ">;"
        }
    .end annotation

    .line 40
    invoke-static {}, Ljava/util/Collections;->emptyList()Ljava/util/List;

    move-result-object p1

    return-object p1
.end method

.method public static $default$createSingletonModules(Lexpo/modules/core/interfaces/Package;Landroid/content/Context;)Ljava/util/List;
    .locals 0
    .param p0, "_this"    # Lexpo/modules/core/interfaces/Package;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/content/Context;",
            ")",
            "Ljava/util/List<",
            "+",
            "Lexpo/modules/core/interfaces/SingletonModule;",
            ">;"
        }
    .end annotation

    .line 32
    invoke-static {}, Ljava/util/Collections;->emptyList()Ljava/util/List;

    move-result-object p1

    return-object p1
.end method

.method public static $default$createViewManagers(Lexpo/modules/core/interfaces/Package;Landroid/content/Context;)Ljava/util/List;
    .locals 0
    .param p0, "_this"    # Lexpo/modules/core/interfaces/Package;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/content/Context;",
            ")",
            "Ljava/util/List<",
            "+",
            "Lexpo/modules/core/ViewManager;",
            ">;"
        }
    .end annotation

    .line 28
    invoke-static {}, Ljava/util/Collections;->emptyList()Ljava/util/List;

    move-result-object p1

    return-object p1
.end method
