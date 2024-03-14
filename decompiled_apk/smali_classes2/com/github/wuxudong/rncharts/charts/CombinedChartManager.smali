.class public Lcom/github/wuxudong/rncharts/charts/CombinedChartManager;
.super Lcom/github/wuxudong/rncharts/charts/BarLineChartBaseManager;
.source "CombinedChartManager.java"


# annotations
.annotation system Ldalvik/annotation/Signature;
    value = {
        "Lcom/github/wuxudong/rncharts/charts/BarLineChartBaseManager<",
        "Lcom/github/mikephil/charting/charts/CombinedChart;",
        "Lcom/github/mikephil/charting/data/Entry;",
        ">;"
    }
.end annotation


# direct methods
.method public constructor <init>()V
    .locals 0

    .line 17
    invoke-direct {p0}, Lcom/github/wuxudong/rncharts/charts/BarLineChartBaseManager;-><init>()V

    return-void
.end method


# virtual methods
.method protected bridge synthetic createViewInstance(Lcom/facebook/react/uimanager/ThemedReactContext;)Landroid/view/View;
    .locals 0

    .line 17
    invoke-virtual {p0, p1}, Lcom/github/wuxudong/rncharts/charts/CombinedChartManager;->createViewInstance(Lcom/facebook/react/uimanager/ThemedReactContext;)Lcom/github/mikephil/charting/charts/CombinedChart;

    move-result-object p1

    return-object p1
.end method

.method protected createViewInstance(Lcom/facebook/react/uimanager/ThemedReactContext;)Lcom/github/mikephil/charting/charts/CombinedChart;
    .locals 1

    .line 26
    new-instance v0, Lcom/github/mikephil/charting/charts/CombinedChart;

    invoke-direct {v0, p1}, Lcom/github/mikephil/charting/charts/CombinedChart;-><init>(Landroid/content/Context;)V

    .line 27
    new-instance p1, Lcom/github/wuxudong/rncharts/listener/RNOnChartValueSelectedListener;

    invoke-direct {p1, v0}, Lcom/github/wuxudong/rncharts/listener/RNOnChartValueSelectedListener;-><init>(Lcom/github/mikephil/charting/charts/Chart;)V

    invoke-virtual {v0, p1}, Lcom/github/mikephil/charting/charts/CombinedChart;->setOnChartValueSelectedListener(Lcom/github/mikephil/charting/listener/OnChartValueSelectedListener;)V

    .line 28
    new-instance p1, Lcom/github/wuxudong/rncharts/listener/RNOnChartGestureListener;

    invoke-direct {p1, v0}, Lcom/github/wuxudong/rncharts/listener/RNOnChartGestureListener;-><init>(Lcom/github/mikephil/charting/charts/Chart;)V

    invoke-virtual {v0, p1}, Lcom/github/mikephil/charting/charts/CombinedChart;->setOnChartGestureListener(Lcom/github/mikephil/charting/listener/OnChartGestureListener;)V

    return-object v0
.end method

.method getDataExtract()Lcom/github/wuxudong/rncharts/data/DataExtract;
    .locals 1

    .line 60
    new-instance v0, Lcom/github/wuxudong/rncharts/data/CombinedDataExtract;

    invoke-direct {v0}, Lcom/github/wuxudong/rncharts/data/CombinedDataExtract;-><init>()V

    return-object v0
.end method

.method public getName()Ljava/lang/String;
    .locals 1

    const-string v0, "RNCombinedChart"

    return-object v0
.end method

.method public setDrawBarShadow(Lcom/github/mikephil/charting/charts/CombinedChart;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "drawBarShadow"
    .end annotation

    .line 50
    invoke-virtual {p1, p2}, Lcom/github/mikephil/charting/charts/CombinedChart;->setDrawBarShadow(Z)V

    return-void
.end method

.method public setDrawOrder(Lcom/github/mikephil/charting/charts/CombinedChart;Lcom/facebook/react/bridge/ReadableArray;)V
    .locals 3
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "drawOrder"
    .end annotation

    .line 34
    new-instance v0, Ljava/util/ArrayList;

    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    const/4 v1, 0x0

    .line 36
    :goto_0
    invoke-interface {p2}, Lcom/facebook/react/bridge/ReadableArray;->size()I

    move-result v2

    if-ge v1, v2, :cond_0

    .line 37
    invoke-interface {p2, v1}, Lcom/facebook/react/bridge/ReadableArray;->getString(I)Ljava/lang/String;

    move-result-object v2

    invoke-static {v2}, Lcom/github/mikephil/charting/charts/CombinedChart$DrawOrder;->valueOf(Ljava/lang/String;)Lcom/github/mikephil/charting/charts/CombinedChart$DrawOrder;

    move-result-object v2

    invoke-interface {v0, v2}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    add-int/lit8 v1, v1, 0x1

    goto :goto_0

    .line 40
    :cond_0
    invoke-interface {v0}, Ljava/util/List;->size()I

    move-result p2

    new-array p2, p2, [Lcom/github/mikephil/charting/charts/CombinedChart$DrawOrder;

    invoke-interface {v0, p2}, Ljava/util/List;->toArray([Ljava/lang/Object;)[Ljava/lang/Object;

    move-result-object p2

    check-cast p2, [Lcom/github/mikephil/charting/charts/CombinedChart$DrawOrder;

    invoke-virtual {p1, p2}, Lcom/github/mikephil/charting/charts/CombinedChart;->setDrawOrder([Lcom/github/mikephil/charting/charts/CombinedChart$DrawOrder;)V

    return-void
.end method

.method public setDrawValueAboveBar(Lcom/github/mikephil/charting/charts/CombinedChart;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "drawValueAboveBar"
    .end annotation

    .line 45
    invoke-virtual {p1, p2}, Lcom/github/mikephil/charting/charts/CombinedChart;->setDrawValueAboveBar(Z)V

    return-void
.end method

.method public setHighlightFullBarEnabled(Lcom/github/mikephil/charting/charts/CombinedChart;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "highlightFullBarEnabled"
    .end annotation

    .line 55
    invoke-virtual {p1, p2}, Lcom/github/mikephil/charting/charts/CombinedChart;->setHighlightFullBarEnabled(Z)V

    return-void
.end method
