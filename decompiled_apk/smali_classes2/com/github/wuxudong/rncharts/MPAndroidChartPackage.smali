.class public Lcom/github/wuxudong/rncharts/MPAndroidChartPackage;
.super Ljava/lang/Object;
.source "MPAndroidChartPackage.java"

# interfaces
.implements Lcom/facebook/react/ReactPackage;


# direct methods
.method public constructor <init>()V
    .locals 0

    .line 22
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public createJSModules()Ljava/util/List;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Ljava/lang/Class<",
            "+",
            "Lcom/facebook/react/bridge/JavaScriptModule;",
            ">;>;"
        }
    .end annotation

    .line 31
    invoke-static {}, Ljava/util/Collections;->emptyList()Ljava/util/List;

    move-result-object v0

    return-object v0
.end method

.method public createNativeModules(Lcom/facebook/react/bridge/ReactApplicationContext;)Ljava/util/List;
    .locals 0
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

    const/4 p1, 0x0

    new-array p1, p1, [Lcom/facebook/react/bridge/NativeModule;

    .line 26
    invoke-static {p1}, Ljava/util/Arrays;->asList([Ljava/lang/Object;)Ljava/util/List;

    move-result-object p1

    return-object p1
.end method

.method public createViewManagers(Lcom/facebook/react/bridge/ReactApplicationContext;)Ljava/util/List;
    .locals 2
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

    const/16 p1, 0x9

    new-array p1, p1, [Lcom/facebook/react/uimanager/ViewManager;

    .line 36
    new-instance v0, Lcom/github/wuxudong/rncharts/charts/BarChartManager;

    invoke-direct {v0}, Lcom/github/wuxudong/rncharts/charts/BarChartManager;-><init>()V

    const/4 v1, 0x0

    aput-object v0, p1, v1

    new-instance v0, Lcom/github/wuxudong/rncharts/charts/HorizontalBarChartManager;

    invoke-direct {v0}, Lcom/github/wuxudong/rncharts/charts/HorizontalBarChartManager;-><init>()V

    const/4 v1, 0x1

    aput-object v0, p1, v1

    new-instance v0, Lcom/github/wuxudong/rncharts/charts/BubbleChartManager;

    invoke-direct {v0}, Lcom/github/wuxudong/rncharts/charts/BubbleChartManager;-><init>()V

    const/4 v1, 0x2

    aput-object v0, p1, v1

    new-instance v0, Lcom/github/wuxudong/rncharts/charts/CandleStickChartManager;

    invoke-direct {v0}, Lcom/github/wuxudong/rncharts/charts/CandleStickChartManager;-><init>()V

    const/4 v1, 0x3

    aput-object v0, p1, v1

    new-instance v0, Lcom/github/wuxudong/rncharts/charts/LineChartManager;

    invoke-direct {v0}, Lcom/github/wuxudong/rncharts/charts/LineChartManager;-><init>()V

    const/4 v1, 0x4

    aput-object v0, p1, v1

    new-instance v0, Lcom/github/wuxudong/rncharts/charts/PieChartManager;

    invoke-direct {v0}, Lcom/github/wuxudong/rncharts/charts/PieChartManager;-><init>()V

    const/4 v1, 0x5

    aput-object v0, p1, v1

    new-instance v0, Lcom/github/wuxudong/rncharts/charts/RadarChartManager;

    invoke-direct {v0}, Lcom/github/wuxudong/rncharts/charts/RadarChartManager;-><init>()V

    const/4 v1, 0x6

    aput-object v0, p1, v1

    new-instance v0, Lcom/github/wuxudong/rncharts/charts/ScatterChartManager;

    invoke-direct {v0}, Lcom/github/wuxudong/rncharts/charts/ScatterChartManager;-><init>()V

    const/4 v1, 0x7

    aput-object v0, p1, v1

    new-instance v0, Lcom/github/wuxudong/rncharts/charts/CombinedChartManager;

    invoke-direct {v0}, Lcom/github/wuxudong/rncharts/charts/CombinedChartManager;-><init>()V

    const/16 v1, 0x8

    aput-object v0, p1, v1

    invoke-static {p1}, Ljava/util/Arrays;->asList([Ljava/lang/Object;)Ljava/util/List;

    move-result-object p1

    return-object p1
.end method
