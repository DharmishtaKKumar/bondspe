.class public abstract Lcom/github/wuxudong/rncharts/charts/YAxisChartBase;
.super Lcom/github/wuxudong/rncharts/charts/ChartBaseManager;
.source "YAxisChartBase.java"


# annotations
.annotation system Ldalvik/annotation/Signature;
    value = {
        "<T:",
        "Lcom/github/mikephil/charting/charts/Chart;",
        "U:",
        "Lcom/github/mikephil/charting/data/Entry;",
        ">",
        "Lcom/github/wuxudong/rncharts/charts/ChartBaseManager<",
        "TT;TU;>;"
    }
.end annotation


# direct methods
.method public constructor <init>()V
    .locals 0

    .line 11
    invoke-direct {p0}, Lcom/github/wuxudong/rncharts/charts/ChartBaseManager;-><init>()V

    return-void
.end method


# virtual methods
.method public abstract setYAxis(Lcom/github/mikephil/charting/charts/Chart;Lcom/facebook/react/bridge/ReadableMap;)V
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "yAxis"
    .end annotation
.end method

.method protected setYAxisConfig(Lcom/github/mikephil/charting/components/YAxis;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 2

    .line 21
    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->Boolean:Lcom/facebook/react/bridge/ReadableType;

    const-string v1, "inverted"

    invoke-static {p2, v0, v1}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_0

    .line 22
    invoke-interface {p2, v1}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    move-result v0

    invoke-virtual {p1, v0}, Lcom/github/mikephil/charting/components/YAxis;->setInverted(Z)V

    .line 24
    :cond_0
    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v1, "spaceTop"

    invoke-static {p2, v0, v1}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_1

    .line 25
    invoke-interface {p2, v1}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v0

    double-to-float v0, v0

    invoke-virtual {p1, v0}, Lcom/github/mikephil/charting/components/YAxis;->setSpaceTop(F)V

    .line 27
    :cond_1
    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v1, "spaceBottom"

    invoke-static {p2, v0, v1}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_2

    .line 28
    invoke-interface {p2, v1}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v0

    double-to-float v0, v0

    invoke-virtual {p1, v0}, Lcom/github/mikephil/charting/components/YAxis;->setSpaceBottom(F)V

    .line 30
    :cond_2
    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->String:Lcom/facebook/react/bridge/ReadableType;

    const-string v1, "position"

    invoke-static {p2, v0, v1}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_3

    .line 31
    invoke-interface {p2, v1}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v0

    invoke-static {v0}, Lcom/github/mikephil/charting/components/YAxis$YAxisLabelPosition;->valueOf(Ljava/lang/String;)Lcom/github/mikephil/charting/components/YAxis$YAxisLabelPosition;

    move-result-object v0

    invoke-virtual {p1, v0}, Lcom/github/mikephil/charting/components/YAxis;->setPosition(Lcom/github/mikephil/charting/components/YAxis$YAxisLabelPosition;)V

    .line 36
    :cond_3
    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->Map:Lcom/facebook/react/bridge/ReadableType;

    const-string v1, "zeroLine"

    invoke-static {p2, v0, v1}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_6

    .line 37
    invoke-interface {p2, v1}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    move-result-object p2

    .line 39
    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->Boolean:Lcom/facebook/react/bridge/ReadableType;

    const-string v1, "enabled"

    invoke-static {p2, v0, v1}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_4

    .line 40
    invoke-interface {p2, v1}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    move-result v0

    invoke-virtual {p1, v0}, Lcom/github/mikephil/charting/components/YAxis;->setDrawZeroLine(Z)V

    .line 42
    :cond_4
    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v1, "lineWidth"

    invoke-static {p2, v0, v1}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_5

    .line 43
    invoke-interface {p2, v1}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v0

    double-to-float v0, v0

    invoke-virtual {p1, v0}, Lcom/github/mikephil/charting/components/YAxis;->setZeroLineWidth(F)V

    .line 45
    :cond_5
    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v1, "lineColor"

    invoke-static {p2, v0, v1}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_6

    .line 46
    invoke-interface {p2, v1}, Lcom/facebook/react/bridge/ReadableMap;->getInt(Ljava/lang/String;)I

    move-result p2

    invoke-virtual {p1, p2}, Lcom/github/mikephil/charting/components/YAxis;->setZeroLineColor(I)V

    :cond_6
    return-void
.end method
