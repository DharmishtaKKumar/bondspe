.class public Lcom/github/wuxudong/rncharts/markers/RNRectangleMarkerView;
.super Lcom/github/mikephil/charting/components/MarkerView;
.source "RNRectangleMarkerView.java"


# instance fields
.field private background:Landroid/graphics/drawable/Drawable;

.field private backgroundLeft:Landroid/graphics/drawable/Drawable;

.field private backgroundRight:Landroid/graphics/drawable/Drawable;

.field private backgroundTop:Landroid/graphics/drawable/Drawable;

.field private backgroundTopLeft:Landroid/graphics/drawable/Drawable;

.field private backgroundTopRight:Landroid/graphics/drawable/Drawable;

.field private digits:I

.field private tvContent:Landroid/widget/TextView;


# direct methods
.method public constructor <init>(Landroid/content/Context;)V
    .locals 2

    .line 36
    sget v0, Lcom/github/wuxudong/rncharts/R$layout;->rectangle_marker:I

    invoke-direct {p0, p1, v0}, Lcom/github/mikephil/charting/components/MarkerView;-><init>(Landroid/content/Context;I)V

    .line 25
    invoke-virtual {p0}, Lcom/github/wuxudong/rncharts/markers/RNRectangleMarkerView;->getResources()Landroid/content/res/Resources;

    move-result-object p1

    sget v0, Lcom/github/wuxudong/rncharts/R$drawable;->rectangle_marker_left:I

    const/4 v1, 0x0

    invoke-static {p1, v0, v1}, Landroidx/core/content/res/ResourcesCompat;->getDrawable(Landroid/content/res/Resources;ILandroid/content/res/Resources$Theme;)Landroid/graphics/drawable/Drawable;

    move-result-object p1

    iput-object p1, p0, Lcom/github/wuxudong/rncharts/markers/RNRectangleMarkerView;->backgroundLeft:Landroid/graphics/drawable/Drawable;

    .line 26
    invoke-virtual {p0}, Lcom/github/wuxudong/rncharts/markers/RNRectangleMarkerView;->getResources()Landroid/content/res/Resources;

    move-result-object p1

    sget v0, Lcom/github/wuxudong/rncharts/R$drawable;->rectangle_marker:I

    invoke-static {p1, v0, v1}, Landroidx/core/content/res/ResourcesCompat;->getDrawable(Landroid/content/res/Resources;ILandroid/content/res/Resources$Theme;)Landroid/graphics/drawable/Drawable;

    move-result-object p1

    iput-object p1, p0, Lcom/github/wuxudong/rncharts/markers/RNRectangleMarkerView;->background:Landroid/graphics/drawable/Drawable;

    .line 27
    invoke-virtual {p0}, Lcom/github/wuxudong/rncharts/markers/RNRectangleMarkerView;->getResources()Landroid/content/res/Resources;

    move-result-object p1

    sget v0, Lcom/github/wuxudong/rncharts/R$drawable;->rectangle_marker_right:I

    invoke-static {p1, v0, v1}, Landroidx/core/content/res/ResourcesCompat;->getDrawable(Landroid/content/res/Resources;ILandroid/content/res/Resources$Theme;)Landroid/graphics/drawable/Drawable;

    move-result-object p1

    iput-object p1, p0, Lcom/github/wuxudong/rncharts/markers/RNRectangleMarkerView;->backgroundRight:Landroid/graphics/drawable/Drawable;

    .line 29
    invoke-virtual {p0}, Lcom/github/wuxudong/rncharts/markers/RNRectangleMarkerView;->getResources()Landroid/content/res/Resources;

    move-result-object p1

    sget v0, Lcom/github/wuxudong/rncharts/R$drawable;->rectangle_marker_top_left:I

    invoke-static {p1, v0, v1}, Landroidx/core/content/res/ResourcesCompat;->getDrawable(Landroid/content/res/Resources;ILandroid/content/res/Resources$Theme;)Landroid/graphics/drawable/Drawable;

    move-result-object p1

    iput-object p1, p0, Lcom/github/wuxudong/rncharts/markers/RNRectangleMarkerView;->backgroundTopLeft:Landroid/graphics/drawable/Drawable;

    .line 30
    invoke-virtual {p0}, Lcom/github/wuxudong/rncharts/markers/RNRectangleMarkerView;->getResources()Landroid/content/res/Resources;

    move-result-object p1

    sget v0, Lcom/github/wuxudong/rncharts/R$drawable;->rectangle_marker_top:I

    invoke-static {p1, v0, v1}, Landroidx/core/content/res/ResourcesCompat;->getDrawable(Landroid/content/res/Resources;ILandroid/content/res/Resources$Theme;)Landroid/graphics/drawable/Drawable;

    move-result-object p1

    iput-object p1, p0, Lcom/github/wuxudong/rncharts/markers/RNRectangleMarkerView;->backgroundTop:Landroid/graphics/drawable/Drawable;

    .line 31
    invoke-virtual {p0}, Lcom/github/wuxudong/rncharts/markers/RNRectangleMarkerView;->getResources()Landroid/content/res/Resources;

    move-result-object p1

    sget v0, Lcom/github/wuxudong/rncharts/R$drawable;->rectangle_marker_top_right:I

    invoke-static {p1, v0, v1}, Landroidx/core/content/res/ResourcesCompat;->getDrawable(Landroid/content/res/Resources;ILandroid/content/res/Resources$Theme;)Landroid/graphics/drawable/Drawable;

    move-result-object p1

    iput-object p1, p0, Lcom/github/wuxudong/rncharts/markers/RNRectangleMarkerView;->backgroundTopRight:Landroid/graphics/drawable/Drawable;

    const/4 p1, 0x0

    .line 33
    iput p1, p0, Lcom/github/wuxudong/rncharts/markers/RNRectangleMarkerView;->digits:I

    .line 38
    sget p1, Lcom/github/wuxudong/rncharts/R$id;->rectangle_tvContent:I

    invoke-virtual {p0, p1}, Lcom/github/wuxudong/rncharts/markers/RNRectangleMarkerView;->findViewById(I)Landroid/view/View;

    move-result-object p1

    check-cast p1, Landroid/widget/TextView;

    iput-object p1, p0, Lcom/github/wuxudong/rncharts/markers/RNRectangleMarkerView;->tvContent:Landroid/widget/TextView;

    return-void
.end method


# virtual methods
.method public getOffset()Lcom/github/mikephil/charting/utils/MPPointF;
    .locals 3

    .line 81
    new-instance v0, Lcom/github/mikephil/charting/utils/MPPointF;

    invoke-virtual {p0}, Lcom/github/wuxudong/rncharts/markers/RNRectangleMarkerView;->getWidth()I

    move-result v1

    div-int/lit8 v1, v1, 0x2

    neg-int v1, v1

    int-to-float v1, v1

    invoke-virtual {p0}, Lcom/github/wuxudong/rncharts/markers/RNRectangleMarkerView;->getHeight()I

    move-result v2

    neg-int v2, v2

    int-to-float v2, v2

    invoke-direct {v0, v1, v2}, Lcom/github/mikephil/charting/utils/MPPointF;-><init>(FF)V

    return-object v0
.end method

.method public getOffsetForDrawingAtPoint(FF)Lcom/github/mikephil/charting/utils/MPPointF;
    .locals 5

    .line 87
    invoke-virtual {p0}, Lcom/github/wuxudong/rncharts/markers/RNRectangleMarkerView;->getOffset()Lcom/github/mikephil/charting/utils/MPPointF;

    move-result-object v0

    .line 89
    new-instance v1, Lcom/github/mikephil/charting/utils/MPPointF;

    invoke-direct {v1}, Lcom/github/mikephil/charting/utils/MPPointF;-><init>()V

    .line 91
    iget v2, v0, Lcom/github/mikephil/charting/utils/MPPointF;->x:F

    iput v2, v1, Lcom/github/mikephil/charting/utils/MPPointF;->x:F

    .line 92
    iget v0, v0, Lcom/github/mikephil/charting/utils/MPPointF;->y:F

    iput v0, v1, Lcom/github/mikephil/charting/utils/MPPointF;->y:F

    .line 94
    invoke-virtual {p0}, Lcom/github/wuxudong/rncharts/markers/RNRectangleMarkerView;->getChartView()Lcom/github/mikephil/charting/charts/Chart;

    move-result-object v0

    .line 96
    invoke-virtual {p0}, Lcom/github/wuxudong/rncharts/markers/RNRectangleMarkerView;->getWidth()I

    move-result v2

    int-to-float v2, v2

    .line 98
    iget v3, v1, Lcom/github/mikephil/charting/utils/MPPointF;->x:F

    add-float/2addr v3, p1

    const/4 v4, 0x0

    cmpg-float v3, v3, v4

    if-gez v3, :cond_1

    .line 99
    iput v4, v1, Lcom/github/mikephil/charting/utils/MPPointF;->x:F

    .line 101
    iget p1, v1, Lcom/github/mikephil/charting/utils/MPPointF;->y:F

    add-float/2addr p2, p1

    cmpg-float p1, p2, v4

    if-gez p1, :cond_0

    .line 102
    iput v4, v1, Lcom/github/mikephil/charting/utils/MPPointF;->y:F

    .line 103
    iget-object p1, p0, Lcom/github/wuxudong/rncharts/markers/RNRectangleMarkerView;->tvContent:Landroid/widget/TextView;

    iget-object p2, p0, Lcom/github/wuxudong/rncharts/markers/RNRectangleMarkerView;->backgroundTopLeft:Landroid/graphics/drawable/Drawable;

    invoke-virtual {p1, p2}, Landroid/widget/TextView;->setBackground(Landroid/graphics/drawable/Drawable;)V

    goto :goto_0

    .line 105
    :cond_0
    iget-object p1, p0, Lcom/github/wuxudong/rncharts/markers/RNRectangleMarkerView;->tvContent:Landroid/widget/TextView;

    iget-object p2, p0, Lcom/github/wuxudong/rncharts/markers/RNRectangleMarkerView;->backgroundLeft:Landroid/graphics/drawable/Drawable;

    invoke-virtual {p1, p2}, Landroid/widget/TextView;->setBackground(Landroid/graphics/drawable/Drawable;)V

    goto :goto_0

    :cond_1
    if-eqz v0, :cond_3

    add-float/2addr p1, v2

    .line 108
    iget v3, v1, Lcom/github/mikephil/charting/utils/MPPointF;->x:F

    add-float/2addr p1, v3

    invoke-virtual {v0}, Lcom/github/mikephil/charting/charts/Chart;->getWidth()I

    move-result v0

    int-to-float v0, v0

    cmpl-float p1, p1, v0

    if-lez p1, :cond_3

    neg-float p1, v2

    .line 109
    iput p1, v1, Lcom/github/mikephil/charting/utils/MPPointF;->x:F

    .line 111
    iget p1, v1, Lcom/github/mikephil/charting/utils/MPPointF;->y:F

    add-float/2addr p2, p1

    cmpg-float p1, p2, v4

    if-gez p1, :cond_2

    .line 112
    iput v4, v1, Lcom/github/mikephil/charting/utils/MPPointF;->y:F

    .line 113
    iget-object p1, p0, Lcom/github/wuxudong/rncharts/markers/RNRectangleMarkerView;->tvContent:Landroid/widget/TextView;

    iget-object p2, p0, Lcom/github/wuxudong/rncharts/markers/RNRectangleMarkerView;->backgroundTopRight:Landroid/graphics/drawable/Drawable;

    invoke-virtual {p1, p2}, Landroid/widget/TextView;->setBackground(Landroid/graphics/drawable/Drawable;)V

    goto :goto_0

    .line 115
    :cond_2
    iget-object p1, p0, Lcom/github/wuxudong/rncharts/markers/RNRectangleMarkerView;->tvContent:Landroid/widget/TextView;

    iget-object p2, p0, Lcom/github/wuxudong/rncharts/markers/RNRectangleMarkerView;->backgroundRight:Landroid/graphics/drawable/Drawable;

    invoke-virtual {p1, p2}, Landroid/widget/TextView;->setBackground(Landroid/graphics/drawable/Drawable;)V

    goto :goto_0

    .line 118
    :cond_3
    iget p1, v1, Lcom/github/mikephil/charting/utils/MPPointF;->y:F

    add-float/2addr p2, p1

    cmpg-float p1, p2, v4

    if-gez p1, :cond_4

    .line 119
    iput v4, v1, Lcom/github/mikephil/charting/utils/MPPointF;->y:F

    .line 120
    iget-object p1, p0, Lcom/github/wuxudong/rncharts/markers/RNRectangleMarkerView;->tvContent:Landroid/widget/TextView;

    iget-object p2, p0, Lcom/github/wuxudong/rncharts/markers/RNRectangleMarkerView;->backgroundTop:Landroid/graphics/drawable/Drawable;

    invoke-virtual {p1, p2}, Landroid/widget/TextView;->setBackground(Landroid/graphics/drawable/Drawable;)V

    goto :goto_0

    .line 122
    :cond_4
    iget-object p1, p0, Lcom/github/wuxudong/rncharts/markers/RNRectangleMarkerView;->tvContent:Landroid/widget/TextView;

    iget-object p2, p0, Lcom/github/wuxudong/rncharts/markers/RNRectangleMarkerView;->background:Landroid/graphics/drawable/Drawable;

    invoke-virtual {p1, p2}, Landroid/widget/TextView;->setBackground(Landroid/graphics/drawable/Drawable;)V

    :goto_0
    return-object v1
.end method

.method public getTvContent()Landroid/widget/TextView;
    .locals 1

    .line 130
    iget-object v0, p0, Lcom/github/wuxudong/rncharts/markers/RNRectangleMarkerView;->tvContent:Landroid/widget/TextView;

    return-object v0
.end method

.method public refreshContent(Lcom/github/mikephil/charting/data/Entry;Lcom/github/mikephil/charting/highlight/Highlight;)V
    .locals 5

    .line 49
    instance-of v0, p1, Lcom/github/mikephil/charting/data/CandleEntry;

    const/4 v1, 0x0

    if-eqz v0, :cond_0

    .line 50
    move-object v0, p1

    check-cast v0, Lcom/github/mikephil/charting/data/CandleEntry;

    .line 51
    invoke-virtual {v0}, Lcom/github/mikephil/charting/data/CandleEntry;->getClose()F

    move-result v0

    iget v2, p0, Lcom/github/wuxudong/rncharts/markers/RNRectangleMarkerView;->digits:I

    invoke-static {v0, v2, v1}, Lcom/github/mikephil/charting/utils/Utils;->formatNumber(FIZ)Ljava/lang/String;

    move-result-object v0

    goto :goto_0

    .line 53
    :cond_0
    invoke-virtual {p1}, Lcom/github/mikephil/charting/data/Entry;->getY()F

    move-result v0

    iget v2, p0, Lcom/github/wuxudong/rncharts/markers/RNRectangleMarkerView;->digits:I

    invoke-static {v0, v2, v1}, Lcom/github/mikephil/charting/utils/Utils;->formatNumber(FIZ)Ljava/lang/String;

    move-result-object v0

    .line 56
    :goto_0
    invoke-virtual {p1}, Lcom/github/mikephil/charting/data/Entry;->getData()Ljava/lang/Object;

    move-result-object v2

    instance-of v2, v2, Ljava/util/Map;

    if-eqz v2, :cond_2

    .line 57
    invoke-virtual {p1}, Lcom/github/mikephil/charting/data/Entry;->getData()Ljava/lang/Object;

    move-result-object v2

    check-cast v2, Ljava/util/Map;

    const-string v3, "marker"

    invoke-interface {v2, v3}, Ljava/util/Map;->containsKey(Ljava/lang/Object;)Z

    move-result v2

    if-eqz v2, :cond_2

    .line 59
    invoke-virtual {p1}, Lcom/github/mikephil/charting/data/Entry;->getData()Ljava/lang/Object;

    move-result-object v0

    check-cast v0, Ljava/util/Map;

    invoke-interface {v0, v3}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object v0

    .line 60
    invoke-virtual {v0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    move-result-object v2

    .line 62
    invoke-virtual {p2}, Lcom/github/mikephil/charting/highlight/Highlight;->getStackIndex()I

    move-result v3

    const/4 v4, -0x1

    if-eq v3, v4, :cond_1

    instance-of v3, v0, Ljava/util/List;

    if-eqz v3, :cond_1

    .line 63
    check-cast v0, Ljava/util/List;

    invoke-virtual {p2}, Lcom/github/mikephil/charting/highlight/Highlight;->getStackIndex()I

    move-result v2

    invoke-interface {v0, v2}, Ljava/util/List;->get(I)Ljava/lang/Object;

    move-result-object v0

    invoke-virtual {v0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    move-result-object v0

    goto :goto_1

    :cond_1
    move-object v0, v2

    .line 69
    :cond_2
    :goto_1
    invoke-static {v0}, Landroid/text/TextUtils;->isEmpty(Ljava/lang/CharSequence;)Z

    move-result v2

    if-eqz v2, :cond_3

    .line 70
    iget-object v0, p0, Lcom/github/wuxudong/rncharts/markers/RNRectangleMarkerView;->tvContent:Landroid/widget/TextView;

    const/4 v1, 0x4

    invoke-virtual {v0, v1}, Landroid/widget/TextView;->setVisibility(I)V

    goto :goto_2

    .line 72
    :cond_3
    iget-object v2, p0, Lcom/github/wuxudong/rncharts/markers/RNRectangleMarkerView;->tvContent:Landroid/widget/TextView;

    invoke-virtual {v2, v0}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 73
    iget-object v0, p0, Lcom/github/wuxudong/rncharts/markers/RNRectangleMarkerView;->tvContent:Landroid/widget/TextView;

    invoke-virtual {v0, v1}, Landroid/widget/TextView;->setVisibility(I)V

    .line 76
    :goto_2
    invoke-super {p0, p1, p2}, Lcom/github/mikephil/charting/components/MarkerView;->refreshContent(Lcom/github/mikephil/charting/data/Entry;Lcom/github/mikephil/charting/highlight/Highlight;)V

    return-void
.end method

.method public setDigits(I)V
    .locals 0

    .line 42
    iput p1, p0, Lcom/github/wuxudong/rncharts/markers/RNRectangleMarkerView;->digits:I

    return-void
.end method
