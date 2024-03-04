.class public Lcom/github/wuxudong/rncharts/listener/RNOnChartValueSelectedListener;
.super Ljava/lang/Object;
.source "RNOnChartValueSelectedListener.java"

# interfaces
.implements Lcom/github/mikephil/charting/listener/OnChartValueSelectedListener;


# instance fields
.field private mWeakChart:Ljava/lang/ref/WeakReference;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/lang/ref/WeakReference<",
            "Lcom/github/mikephil/charting/charts/Chart;",
            ">;"
        }
    .end annotation
.end field


# direct methods
.method public constructor <init>(Lcom/github/mikephil/charting/charts/Chart;)V
    .locals 1

    .line 20
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 21
    new-instance v0, Ljava/lang/ref/WeakReference;

    invoke-direct {v0, p1}, Ljava/lang/ref/WeakReference;-><init>(Ljava/lang/Object;)V

    iput-object v0, p0, Lcom/github/wuxudong/rncharts/listener/RNOnChartValueSelectedListener;->mWeakChart:Ljava/lang/ref/WeakReference;

    return-void
.end method


# virtual methods
.method public onNothingSelected()V
    .locals 4

    .line 40
    iget-object v0, p0, Lcom/github/wuxudong/rncharts/listener/RNOnChartValueSelectedListener;->mWeakChart:Ljava/lang/ref/WeakReference;

    if-eqz v0, :cond_0

    .line 41
    invoke-virtual {v0}, Ljava/lang/ref/WeakReference;->get()Ljava/lang/Object;

    move-result-object v0

    check-cast v0, Lcom/github/mikephil/charting/charts/Chart;

    .line 43
    invoke-virtual {v0}, Lcom/github/mikephil/charting/charts/Chart;->getContext()Landroid/content/Context;

    move-result-object v1

    check-cast v1, Lcom/facebook/react/bridge/ReactContext;

    .line 44
    const-class v2, Lcom/facebook/react/uimanager/events/RCTEventEmitter;

    invoke-virtual {v1, v2}, Lcom/facebook/react/bridge/ReactContext;->getJSModule(Ljava/lang/Class;)Lcom/facebook/react/bridge/JavaScriptModule;

    move-result-object v1

    check-cast v1, Lcom/facebook/react/uimanager/events/RCTEventEmitter;

    .line 45
    invoke-virtual {v0}, Lcom/github/mikephil/charting/charts/Chart;->getId()I

    move-result v0

    const/4 v2, 0x0

    const-string v3, "topSelect"

    .line 44
    invoke-interface {v1, v0, v3, v2}, Lcom/facebook/react/uimanager/events/RCTEventEmitter;->receiveEvent(ILjava/lang/String;Lcom/facebook/react/bridge/WritableMap;)V

    :cond_0
    return-void
.end method

.method public onValueSelected(Lcom/github/mikephil/charting/data/Entry;Lcom/github/mikephil/charting/highlight/Highlight;)V
    .locals 2

    .line 27
    iget-object p2, p0, Lcom/github/wuxudong/rncharts/listener/RNOnChartValueSelectedListener;->mWeakChart:Ljava/lang/ref/WeakReference;

    if-eqz p2, :cond_0

    .line 28
    invoke-virtual {p2}, Ljava/lang/ref/WeakReference;->get()Ljava/lang/Object;

    move-result-object p2

    check-cast p2, Lcom/github/mikephil/charting/charts/Chart;

    .line 30
    invoke-virtual {p2}, Lcom/github/mikephil/charting/charts/Chart;->getContext()Landroid/content/Context;

    move-result-object v0

    check-cast v0, Lcom/facebook/react/bridge/ReactContext;

    .line 31
    const-class v1, Lcom/facebook/react/uimanager/events/RCTEventEmitter;

    invoke-virtual {v0, v1}, Lcom/facebook/react/bridge/ReactContext;->getJSModule(Ljava/lang/Class;)Lcom/facebook/react/bridge/JavaScriptModule;

    move-result-object v0

    check-cast v0, Lcom/facebook/react/uimanager/events/RCTEventEmitter;

    .line 32
    invoke-virtual {p2}, Lcom/github/mikephil/charting/charts/Chart;->getId()I

    move-result p2

    .line 34
    invoke-static {p1}, Lcom/github/wuxudong/rncharts/utils/EntryToWritableMapUtils;->convertEntryToWritableMap(Lcom/github/mikephil/charting/data/Entry;)Lcom/facebook/react/bridge/WritableMap;

    move-result-object p1

    const-string v1, "topSelect"

    .line 31
    invoke-interface {v0, p2, v1, p1}, Lcom/facebook/react/uimanager/events/RCTEventEmitter;->receiveEvent(ILjava/lang/String;Lcom/facebook/react/bridge/WritableMap;)V

    :cond_0
    return-void
.end method
