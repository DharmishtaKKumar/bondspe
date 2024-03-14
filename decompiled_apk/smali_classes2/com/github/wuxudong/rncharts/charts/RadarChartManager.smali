.class public Lcom/github/wuxudong/rncharts/charts/RadarChartManager;
.super Lcom/github/wuxudong/rncharts/charts/YAxisChartBase;
.source "RadarChartManager.java"


# annotations
.annotation system Ldalvik/annotation/Signature;
    value = {
        "Lcom/github/wuxudong/rncharts/charts/YAxisChartBase<",
        "Lcom/github/mikephil/charting/charts/RadarChart;",
        "Lcom/github/mikephil/charting/data/RadarEntry;",
        ">;"
    }
.end annotation


# direct methods
.method public constructor <init>()V
    .locals 0

    .line 18
    invoke-direct {p0}, Lcom/github/wuxudong/rncharts/charts/YAxisChartBase;-><init>()V

    return-void
.end method


# virtual methods
.method protected bridge synthetic createViewInstance(Lcom/facebook/react/uimanager/ThemedReactContext;)Landroid/view/View;
    .locals 0

    .line 18
    invoke-virtual {p0, p1}, Lcom/github/wuxudong/rncharts/charts/RadarChartManager;->createViewInstance(Lcom/facebook/react/uimanager/ThemedReactContext;)Lcom/github/mikephil/charting/charts/RadarChart;

    move-result-object p1

    return-object p1
.end method

.method protected createViewInstance(Lcom/facebook/react/uimanager/ThemedReactContext;)Lcom/github/mikephil/charting/charts/RadarChart;
    .locals 1

    .line 27
    new-instance v0, Lcom/github/mikephil/charting/charts/RadarChart;

    invoke-direct {v0, p1}, Lcom/github/mikephil/charting/charts/RadarChart;-><init>(Landroid/content/Context;)V

    .line 28
    new-instance p1, Lcom/github/wuxudong/rncharts/listener/RNOnChartValueSelectedListener;

    invoke-direct {p1, v0}, Lcom/github/wuxudong/rncharts/listener/RNOnChartValueSelectedListener;-><init>(Lcom/github/mikephil/charting/charts/Chart;)V

    invoke-virtual {v0, p1}, Lcom/github/mikephil/charting/charts/RadarChart;->setOnChartValueSelectedListener(Lcom/github/mikephil/charting/listener/OnChartValueSelectedListener;)V

    .line 29
    new-instance p1, Lcom/github/wuxudong/rncharts/listener/RNOnChartGestureListener;

    invoke-direct {p1, v0}, Lcom/github/wuxudong/rncharts/listener/RNOnChartGestureListener;-><init>(Lcom/github/mikephil/charting/charts/Chart;)V

    invoke-virtual {v0, p1}, Lcom/github/mikephil/charting/charts/RadarChart;->setOnChartGestureListener(Lcom/github/mikephil/charting/listener/OnChartGestureListener;)V

    return-object v0
.end method

.method getDataExtract()Lcom/github/wuxudong/rncharts/data/DataExtract;
    .locals 1

    .line 35
    new-instance v0, Lcom/github/wuxudong/rncharts/data/RadarDataExtract;

    invoke-direct {v0}, Lcom/github/wuxudong/rncharts/data/RadarDataExtract;-><init>()V

    return-object v0
.end method

.method public getName()Ljava/lang/String;
    .locals 1

    const-string v0, "RNRadarChart"

    return-object v0
.end method

.method public setDrawWeb(Lcom/github/mikephil/charting/charts/RadarChart;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "drawWeb"
    .end annotation

    .line 80
    invoke-virtual {p1, p2}, Lcom/github/mikephil/charting/charts/RadarChart;->setDrawWeb(Z)V

    return-void
.end method

.method public setExtraOffsets(Lcom/github/mikephil/charting/charts/RadarChart;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 10
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "extraOffsets"
    .end annotation

    .line 92
    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v1, "left"

    invoke-static {p2, v0, v1}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v0

    const-wide/16 v2, 0x0

    if-eqz v0, :cond_0

    .line 93
    invoke-interface {p2, v1}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v0

    goto :goto_0

    :cond_0
    move-wide v0, v2

    .line 95
    :goto_0
    sget-object v4, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v5, "top"

    invoke-static {p2, v4, v5}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v4

    if-eqz v4, :cond_1

    .line 96
    invoke-interface {p2, v5}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v4

    goto :goto_1

    :cond_1
    move-wide v4, v2

    .line 98
    :goto_1
    sget-object v6, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v7, "right"

    invoke-static {p2, v6, v7}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v6

    if-eqz v6, :cond_2

    .line 99
    invoke-interface {p2, v7}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v6

    goto :goto_2

    :cond_2
    move-wide v6, v2

    .line 101
    :goto_2
    sget-object v8, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v9, "bottom"

    invoke-static {p2, v8, v9}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v8

    if-eqz v8, :cond_3

    .line 102
    invoke-interface {p2, v9}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v2

    :cond_3
    double-to-float p2, v0

    double-to-float v0, v4

    double-to-float v1, v6

    double-to-float v2, v2

    .line 104
    invoke-virtual {p1, p2, v0, v1, v2}, Lcom/github/mikephil/charting/charts/RadarChart;->setExtraOffsets(FFFF)V

    return-void
.end method

.method public setMinOffset(Lcom/github/mikephil/charting/charts/RadarChart;F)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "minOffset"
    .end annotation

    .line 85
    invoke-virtual {p1, p2}, Lcom/github/mikephil/charting/charts/RadarChart;->setMinOffset(F)V

    return-void
.end method

.method public setRotationAngle(Lcom/github/mikephil/charting/charts/RadarChart;F)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "rotationAngle"
    .end annotation

    .line 114
    invoke-virtual {p1, p2}, Lcom/github/mikephil/charting/charts/RadarChart;->setRotationAngle(F)V

    return-void
.end method

.method public setRotationEnabled(Lcom/github/mikephil/charting/charts/RadarChart;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "rotationEnabled"
    .end annotation

    .line 109
    invoke-virtual {p1, p2}, Lcom/github/mikephil/charting/charts/RadarChart;->setRotationEnabled(Z)V

    return-void
.end method

.method public setSkipWebLineCount(Lcom/github/mikephil/charting/charts/RadarChart;I)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "skipWebLineCount"
    .end annotation

    .line 49
    invoke-virtual {p1, p2}, Lcom/github/mikephil/charting/charts/RadarChart;->setSkipWebLineCount(I)V

    return-void
.end method

.method public setWebAlpha(Lcom/github/mikephil/charting/charts/RadarChart;I)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "webAlpha"
    .end annotation

    .line 64
    invoke-virtual {p1, p2}, Lcom/github/mikephil/charting/charts/RadarChart;->setWebAlpha(I)V

    return-void
.end method

.method public setWebColor(Lcom/github/mikephil/charting/charts/RadarChart;I)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "webColor"
    .end annotation

    .line 69
    invoke-virtual {p1, p2}, Lcom/github/mikephil/charting/charts/RadarChart;->setWebColor(I)V

    return-void
.end method

.method public setWebColorInner(Lcom/github/mikephil/charting/charts/RadarChart;I)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "webColorInner"
    .end annotation

    .line 75
    invoke-virtual {p1, p2}, Lcom/github/mikephil/charting/charts/RadarChart;->setWebColorInner(I)V

    return-void
.end method

.method public setWebLineWidth(Lcom/github/mikephil/charting/charts/RadarChart;F)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "webLineWidth"
    .end annotation

    .line 54
    invoke-virtual {p1, p2}, Lcom/github/mikephil/charting/charts/RadarChart;->setWebLineWidth(F)V

    return-void
.end method

.method public setWebLineWidthInner(Lcom/github/mikephil/charting/charts/RadarChart;F)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "webLineWidthInner"
    .end annotation

    .line 59
    invoke-virtual {p1, p2}, Lcom/github/mikephil/charting/charts/RadarChart;->setWebLineWidthInner(F)V

    return-void
.end method

.method public setYAxis(Lcom/github/mikephil/charting/charts/Chart;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 1

    .line 40
    move-object v0, p1

    check-cast v0, Lcom/github/mikephil/charting/charts/RadarChart;

    .line 41
    invoke-virtual {v0}, Lcom/github/mikephil/charting/charts/RadarChart;->getYAxis()Lcom/github/mikephil/charting/components/YAxis;

    move-result-object v0

    .line 43
    invoke-virtual {p0, p1, v0, p2}, Lcom/github/wuxudong/rncharts/charts/RadarChartManager;->setCommonAxisConfig(Lcom/github/mikephil/charting/charts/Chart;Lcom/github/mikephil/charting/components/AxisBase;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 44
    invoke-virtual {p0, v0, p2}, Lcom/github/wuxudong/rncharts/charts/RadarChartManager;->setYAxisConfig(Lcom/github/mikephil/charting/components/YAxis;Lcom/facebook/react/bridge/ReadableMap;)V

    return-void
.end method
