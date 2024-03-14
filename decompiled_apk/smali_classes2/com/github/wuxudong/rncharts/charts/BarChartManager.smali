.class public Lcom/github/wuxudong/rncharts/charts/BarChartManager;
.super Lcom/github/wuxudong/rncharts/charts/BarLineChartBaseManager;
.source "BarChartManager.java"


# annotations
.annotation system Ldalvik/annotation/Signature;
    value = {
        "Lcom/github/wuxudong/rncharts/charts/BarLineChartBaseManager<",
        "Lcom/github/mikephil/charting/charts/BarChart;",
        "Lcom/github/mikephil/charting/data/BarEntry;",
        ">;"
    }
.end annotation


# direct methods
.method public constructor <init>()V
    .locals 0

    .line 12
    invoke-direct {p0}, Lcom/github/wuxudong/rncharts/charts/BarLineChartBaseManager;-><init>()V

    return-void
.end method


# virtual methods
.method protected bridge synthetic createViewInstance(Lcom/facebook/react/uimanager/ThemedReactContext;)Landroid/view/View;
    .locals 0

    .line 12
    invoke-virtual {p0, p1}, Lcom/github/wuxudong/rncharts/charts/BarChartManager;->createViewInstance(Lcom/facebook/react/uimanager/ThemedReactContext;)Lcom/github/mikephil/charting/charts/BarChart;

    move-result-object p1

    return-object p1
.end method

.method protected createViewInstance(Lcom/facebook/react/uimanager/ThemedReactContext;)Lcom/github/mikephil/charting/charts/BarChart;
    .locals 1

    .line 21
    new-instance v0, Lcom/github/mikephil/charting/charts/BarChart;

    invoke-direct {v0, p1}, Lcom/github/mikephil/charting/charts/BarChart;-><init>(Landroid/content/Context;)V

    .line 22
    new-instance p1, Lcom/github/wuxudong/rncharts/listener/RNOnChartValueSelectedListener;

    invoke-direct {p1, v0}, Lcom/github/wuxudong/rncharts/listener/RNOnChartValueSelectedListener;-><init>(Lcom/github/mikephil/charting/charts/Chart;)V

    invoke-virtual {v0, p1}, Lcom/github/mikephil/charting/charts/BarChart;->setOnChartValueSelectedListener(Lcom/github/mikephil/charting/listener/OnChartValueSelectedListener;)V

    .line 23
    new-instance p1, Lcom/github/wuxudong/rncharts/listener/RNOnChartGestureListener;

    invoke-direct {p1, v0}, Lcom/github/wuxudong/rncharts/listener/RNOnChartGestureListener;-><init>(Lcom/github/mikephil/charting/charts/Chart;)V

    invoke-virtual {v0, p1}, Lcom/github/mikephil/charting/charts/BarChart;->setOnChartGestureListener(Lcom/github/mikephil/charting/listener/OnChartGestureListener;)V

    return-object v0
.end method

.method getDataExtract()Lcom/github/wuxudong/rncharts/data/DataExtract;
    .locals 1

    .line 29
    new-instance v0, Lcom/github/wuxudong/rncharts/data/BarDataExtract;

    invoke-direct {v0}, Lcom/github/wuxudong/rncharts/data/BarDataExtract;-><init>()V

    return-object v0
.end method

.method public getName()Ljava/lang/String;
    .locals 1

    const-string v0, "RNBarChart"

    return-object v0
.end method

.method public setDrawBarShadow(Lcom/github/mikephil/charting/charts/BarChart;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "drawBarShadow"
    .end annotation

    .line 39
    invoke-virtual {p1, p2}, Lcom/github/mikephil/charting/charts/BarChart;->setDrawBarShadow(Z)V

    return-void
.end method

.method public setDrawValueAboveBar(Lcom/github/mikephil/charting/charts/BarChart;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "drawValueAboveBar"
    .end annotation

    .line 34
    invoke-virtual {p1, p2}, Lcom/github/mikephil/charting/charts/BarChart;->setDrawValueAboveBar(Z)V

    return-void
.end method

.method public setHighlightFullBarEnabled(Lcom/github/mikephil/charting/charts/BarChart;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "highlightFullBarEnabled"
    .end annotation

    .line 44
    invoke-virtual {p1, p2}, Lcom/github/mikephil/charting/charts/BarChart;->setHighlightFullBarEnabled(Z)V

    return-void
.end method
