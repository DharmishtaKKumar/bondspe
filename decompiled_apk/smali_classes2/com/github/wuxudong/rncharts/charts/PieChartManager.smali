.class public Lcom/github/wuxudong/rncharts/charts/PieChartManager;
.super Lcom/github/wuxudong/rncharts/charts/ChartBaseManager;
.source "PieChartManager.java"


# annotations
.annotation system Ldalvik/annotation/Signature;
    value = {
        "Lcom/github/wuxudong/rncharts/charts/ChartBaseManager<",
        "Lcom/github/mikephil/charting/charts/PieChart;",
        "Lcom/github/mikephil/charting/data/PieEntry;",
        ">;"
    }
.end annotation


# direct methods
.method public constructor <init>()V
    .locals 0

    .line 16
    invoke-direct {p0}, Lcom/github/wuxudong/rncharts/charts/ChartBaseManager;-><init>()V

    return-void
.end method


# virtual methods
.method protected bridge synthetic createViewInstance(Lcom/facebook/react/uimanager/ThemedReactContext;)Landroid/view/View;
    .locals 0

    .line 16
    invoke-virtual {p0, p1}, Lcom/github/wuxudong/rncharts/charts/PieChartManager;->createViewInstance(Lcom/facebook/react/uimanager/ThemedReactContext;)Lcom/github/mikephil/charting/charts/PieChart;

    move-result-object p1

    return-object p1
.end method

.method protected createViewInstance(Lcom/facebook/react/uimanager/ThemedReactContext;)Lcom/github/mikephil/charting/charts/PieChart;
    .locals 1

    .line 25
    new-instance v0, Lcom/github/mikephil/charting/charts/PieChart;

    invoke-direct {v0, p1}, Lcom/github/mikephil/charting/charts/PieChart;-><init>(Landroid/content/Context;)V

    .line 26
    new-instance p1, Lcom/github/wuxudong/rncharts/listener/RNOnChartValueSelectedListener;

    invoke-direct {p1, v0}, Lcom/github/wuxudong/rncharts/listener/RNOnChartValueSelectedListener;-><init>(Lcom/github/mikephil/charting/charts/Chart;)V

    invoke-virtual {v0, p1}, Lcom/github/mikephil/charting/charts/PieChart;->setOnChartValueSelectedListener(Lcom/github/mikephil/charting/listener/OnChartValueSelectedListener;)V

    .line 27
    new-instance p1, Lcom/github/wuxudong/rncharts/listener/RNOnChartGestureListener;

    invoke-direct {p1, v0}, Lcom/github/wuxudong/rncharts/listener/RNOnChartGestureListener;-><init>(Lcom/github/mikephil/charting/charts/Chart;)V

    invoke-virtual {v0, p1}, Lcom/github/mikephil/charting/charts/PieChart;->setOnChartGestureListener(Lcom/github/mikephil/charting/listener/OnChartGestureListener;)V

    return-object v0
.end method

.method getDataExtract()Lcom/github/wuxudong/rncharts/data/DataExtract;
    .locals 1

    .line 33
    new-instance v0, Lcom/github/wuxudong/rncharts/data/PieDataExtract;

    invoke-direct {v0}, Lcom/github/wuxudong/rncharts/data/PieDataExtract;-><init>()V

    return-object v0
.end method

.method public getName()Ljava/lang/String;
    .locals 1

    const-string v0, "RNPieChart"

    return-object v0
.end method

.method public setCenterText(Lcom/github/mikephil/charting/charts/PieChart;Ljava/lang/String;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "centerText"
    .end annotation

    .line 67
    invoke-virtual {p1, p2}, Lcom/github/mikephil/charting/charts/PieChart;->setCenterText(Ljava/lang/CharSequence;)V

    return-void
.end method

.method public setCenterTextRadiusPercent(Lcom/github/mikephil/charting/charts/PieChart;F)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "centerTextRadiusPercent"
    .end annotation

    .line 93
    invoke-virtual {p1, p2}, Lcom/github/mikephil/charting/charts/PieChart;->setCenterTextRadiusPercent(F)V

    return-void
.end method

.method public setDrawEntryLabels(Lcom/github/mikephil/charting/charts/PieChart;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "drawEntryLabels"
    .end annotation

    .line 57
    invoke-virtual {p1, p2}, Lcom/github/mikephil/charting/charts/PieChart;->setDrawEntryLabels(Z)V

    return-void
.end method

.method public setEntryLabelColor(Lcom/github/mikephil/charting/charts/PieChart;Ljava/lang/Integer;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "entryLabelColor"
    .end annotation

    .line 118
    invoke-virtual {p2}, Ljava/lang/Integer;->intValue()I

    move-result p2

    invoke-virtual {p1, p2}, Lcom/github/mikephil/charting/charts/PieChart;->setEntryLabelColor(I)V

    return-void
.end method

.method public setEntryLabelFontFamily(Lcom/github/mikephil/charting/charts/PieChart;Ljava/lang/String;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "entryLabelFontFamily"
    .end annotation

    .line 128
    invoke-static {p1, p2}, Lcom/github/wuxudong/rncharts/utils/TypefaceUtils;->getTypeface(Lcom/github/mikephil/charting/charts/Chart;Ljava/lang/String;)Landroid/graphics/Typeface;

    move-result-object p2

    invoke-virtual {p1, p2}, Lcom/github/mikephil/charting/charts/PieChart;->setEntryLabelTypeface(Landroid/graphics/Typeface;)V

    return-void
.end method

.method public setEntryLabelTextSize(Lcom/github/mikephil/charting/charts/PieChart;F)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "entryLabelTextSize"
    .end annotation

    .line 123
    invoke-virtual {p1, p2}, Lcom/github/mikephil/charting/charts/PieChart;->setEntryLabelTextSize(F)V

    return-void
.end method

.method public setExtraOffsets(Lcom/github/mikephil/charting/charts/PieChart;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 10
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "extraOffsets"
    .end annotation

    .line 40
    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v1, "left"

    invoke-static {p2, v0, v1}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v0

    const-wide/16 v2, 0x0

    if-eqz v0, :cond_0

    .line 41
    invoke-interface {p2, v1}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v0

    goto :goto_0

    :cond_0
    move-wide v0, v2

    .line 43
    :goto_0
    sget-object v4, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v5, "top"

    invoke-static {p2, v4, v5}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v4

    if-eqz v4, :cond_1

    .line 44
    invoke-interface {p2, v5}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v4

    goto :goto_1

    :cond_1
    move-wide v4, v2

    .line 46
    :goto_1
    sget-object v6, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v7, "right"

    invoke-static {p2, v6, v7}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v6

    if-eqz v6, :cond_2

    .line 47
    invoke-interface {p2, v7}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v6

    goto :goto_2

    :cond_2
    move-wide v6, v2

    .line 49
    :goto_2
    sget-object v8, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v9, "bottom"

    invoke-static {p2, v8, v9}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v8

    if-eqz v8, :cond_3

    .line 50
    invoke-interface {p2, v9}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v2

    :cond_3
    double-to-float p2, v0

    double-to-float v0, v4

    double-to-float v1, v6

    double-to-float v2, v2

    .line 52
    invoke-virtual {p1, p2, v0, v1, v2}, Lcom/github/mikephil/charting/charts/PieChart;->setExtraOffsets(FFFF)V

    return-void
.end method

.method public setHoleColor(Lcom/github/mikephil/charting/charts/PieChart;Ljava/lang/Integer;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "holeColor"
    .end annotation

    .line 103
    invoke-virtual {p2}, Ljava/lang/Integer;->intValue()I

    move-result p2

    invoke-virtual {p1, p2}, Lcom/github/mikephil/charting/charts/PieChart;->setHoleColor(I)V

    return-void
.end method

.method public setHoleRadius(Lcom/github/mikephil/charting/charts/PieChart;F)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "holeRadius"
    .end annotation

    .line 98
    invoke-virtual {p1, p2}, Lcom/github/mikephil/charting/charts/PieChart;->setHoleRadius(F)V

    return-void
.end method

.method public setMaxAngle(Lcom/github/mikephil/charting/charts/PieChart;F)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "maxAngle"
    .end annotation

    .line 133
    invoke-virtual {p1, p2}, Lcom/github/mikephil/charting/charts/PieChart;->setMaxAngle(F)V

    return-void
.end method

.method public setRotationAngle(Lcom/github/mikephil/charting/charts/PieChart;F)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "rotationAngle"
    .end annotation

    .line 143
    invoke-virtual {p1, p2}, Lcom/github/mikephil/charting/charts/PieChart;->setRotationAngle(F)V

    return-void
.end method

.method public setRotationEnabled(Lcom/github/mikephil/charting/charts/PieChart;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "rotationEnabled"
    .end annotation

    .line 138
    invoke-virtual {p1, p2}, Lcom/github/mikephil/charting/charts/PieChart;->setRotationEnabled(Z)V

    return-void
.end method

.method public setStyledCenterText(Lcom/github/mikephil/charting/charts/PieChart;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 2
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "styledCenterText"
    .end annotation

    .line 72
    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->String:Lcom/facebook/react/bridge/ReadableType;

    const-string v1, "text"

    invoke-static {p2, v0, v1}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_0

    .line 73
    invoke-interface {p2, v1}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v0

    invoke-virtual {p1, v0}, Lcom/github/mikephil/charting/charts/PieChart;->setCenterText(Ljava/lang/CharSequence;)V

    goto :goto_0

    :cond_0
    const-string v0, ""

    .line 75
    invoke-virtual {p1, v0}, Lcom/github/mikephil/charting/charts/PieChart;->setCenterText(Ljava/lang/CharSequence;)V

    .line 78
    :goto_0
    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v1, "color"

    invoke-static {p2, v0, v1}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_1

    .line 79
    invoke-interface {p2, v1}, Lcom/facebook/react/bridge/ReadableMap;->getInt(Ljava/lang/String;)I

    move-result v0

    invoke-virtual {p1, v0}, Lcom/github/mikephil/charting/charts/PieChart;->setCenterTextColor(I)V

    .line 82
    :cond_1
    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v1, "size"

    invoke-static {p2, v0, v1}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_2

    .line 83
    invoke-interface {p2, v1}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v0

    double-to-float v0, v0

    invoke-virtual {p1, v0}, Lcom/github/mikephil/charting/charts/PieChart;->setCenterTextSize(F)V

    .line 86
    :cond_2
    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->String:Lcom/facebook/react/bridge/ReadableType;

    const-string v1, "fontFamily"

    invoke-static {p2, v0, v1}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_3

    .line 87
    invoke-static {p1, p2}, Lcom/github/wuxudong/rncharts/utils/TypefaceUtils;->getTypeface(Lcom/github/mikephil/charting/charts/Chart;Lcom/facebook/react/bridge/ReadableMap;)Landroid/graphics/Typeface;

    move-result-object p2

    invoke-virtual {p1, p2}, Lcom/github/mikephil/charting/charts/PieChart;->setCenterTextTypeface(Landroid/graphics/Typeface;)V

    :cond_3
    return-void
.end method

.method public setTransparentCircleColor(Lcom/github/mikephil/charting/charts/PieChart;Ljava/lang/Integer;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "transparentCircleColor"
    .end annotation

    .line 113
    invoke-virtual {p2}, Ljava/lang/Integer;->intValue()I

    move-result p2

    invoke-virtual {p1, p2}, Lcom/github/mikephil/charting/charts/PieChart;->setTransparentCircleColor(I)V

    return-void
.end method

.method public setTransparentCircleRadius(Lcom/github/mikephil/charting/charts/PieChart;F)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "transparentCircleRadius"
    .end annotation

    .line 108
    invoke-virtual {p1, p2}, Lcom/github/mikephil/charting/charts/PieChart;->setTransparentCircleRadius(F)V

    return-void
.end method

.method public setUsePercentValues(Lcom/github/mikephil/charting/charts/PieChart;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "usePercentValues"
    .end annotation

    .line 62
    invoke-virtual {p1, p2}, Lcom/github/mikephil/charting/charts/PieChart;->setUsePercentValues(Z)V

    return-void
.end method
