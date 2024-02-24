.class public Lcom/github/wuxudong/rncharts/utils/ChartDataSetConfigUtils;
.super Ljava/lang/Object;
.source "ChartDataSetConfigUtils.java"


# direct methods
.method public constructor <init>()V
    .locals 0

    .line 30
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public static commonBarLineScatterCandleBubbleConfig(Lcom/github/mikephil/charting/data/BarLineScatterCandleBubbleDataSet;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 2

    .line 119
    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v1, "highlightColor"

    invoke-static {p1, v0, v1}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_0

    .line 120
    invoke-interface {p1, v1}, Lcom/facebook/react/bridge/ReadableMap;->getInt(Ljava/lang/String;)I

    move-result p1

    invoke-virtual {p0, p1}, Lcom/github/mikephil/charting/data/BarLineScatterCandleBubbleDataSet;->setHighLightColor(I)V

    :cond_0
    return-void
.end method

.method public static commonConfig(Lcom/github/mikephil/charting/charts/Chart;Lcom/github/mikephil/charting/data/DataSet;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 7

    .line 34
    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v1, "color"

    invoke-static {p2, v0, v1}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_0

    .line 35
    invoke-interface {p2, v1}, Lcom/facebook/react/bridge/ReadableMap;->getInt(Ljava/lang/String;)I

    move-result v0

    invoke-virtual {p1, v0}, Lcom/github/mikephil/charting/data/DataSet;->setColor(I)V

    .line 37
    :cond_0
    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->Array:Lcom/facebook/react/bridge/ReadableType;

    const-string v1, "colors"

    invoke-static {p2, v0, v1}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_1

    .line 38
    invoke-interface {p2, v1}, Lcom/facebook/react/bridge/ReadableMap;->getArray(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableArray;

    move-result-object v0

    invoke-static {v0}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->convertToIntArray(Lcom/facebook/react/bridge/ReadableArray;)[I

    move-result-object v0

    invoke-virtual {p1, v0}, Lcom/github/mikephil/charting/data/DataSet;->setColors([I)V

    .line 43
    :cond_1
    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->Boolean:Lcom/facebook/react/bridge/ReadableType;

    const-string v1, "drawValues"

    invoke-static {p2, v0, v1}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_2

    .line 44
    invoke-interface {p2, v1}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    move-result v0

    invoke-virtual {p1, v0}, Lcom/github/mikephil/charting/data/DataSet;->setDrawValues(Z)V

    .line 47
    :cond_2
    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->Boolean:Lcom/facebook/react/bridge/ReadableType;

    const-string v1, "highlightEnabled"

    invoke-static {p2, v0, v1}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_3

    .line 48
    invoke-interface {p2, v1}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    move-result v0

    invoke-virtual {p1, v0}, Lcom/github/mikephil/charting/data/DataSet;->setHighlightEnabled(Z)V

    .line 51
    :cond_3
    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->Boolean:Lcom/facebook/react/bridge/ReadableType;

    const-string v1, "visible"

    invoke-static {p2, v0, v1}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_4

    .line 52
    invoke-interface {p2, v1}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    move-result v0

    invoke-virtual {p1, v0}, Lcom/github/mikephil/charting/data/DataSet;->setVisible(Z)V

    .line 55
    :cond_4
    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v1, "valueTextSize"

    invoke-static {p2, v0, v1}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_5

    .line 56
    invoke-interface {p2, v1}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v0

    double-to-float v0, v0

    invoke-virtual {p1, v0}, Lcom/github/mikephil/charting/data/DataSet;->setValueTextSize(F)V

    .line 59
    :cond_5
    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v1, "valueTextColor"

    invoke-static {p2, v0, v1}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_6

    .line 60
    invoke-interface {p2, v1}, Lcom/facebook/react/bridge/ReadableMap;->getInt(Ljava/lang/String;)I

    move-result v0

    invoke-virtual {p1, v0}, Lcom/github/mikephil/charting/data/DataSet;->setValueTextColor(I)V

    .line 63
    :cond_6
    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->String:Lcom/facebook/react/bridge/ReadableType;

    const-string v1, "valueFormatter"

    invoke-static {p2, v0, v1}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_f

    .line 64
    invoke-interface {p2, v1}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v0

    const-string v1, "largeValue"

    .line 66
    invoke-virtual {v1, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v1

    if-eqz v1, :cond_7

    .line 67
    new-instance v0, Lcom/github/mikephil/charting/formatter/LargeValueFormatter;

    invoke-direct {v0}, Lcom/github/mikephil/charting/formatter/LargeValueFormatter;-><init>()V

    invoke-virtual {p1, v0}, Lcom/github/mikephil/charting/data/DataSet;->setValueFormatter(Lcom/github/mikephil/charting/formatter/ValueFormatter;)V

    goto/16 :goto_1

    :cond_7
    const-string v1, "percent"

    .line 68
    invoke-virtual {v1, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v1

    if-eqz v1, :cond_8

    .line 69
    new-instance v0, Lcom/github/mikephil/charting/formatter/PercentFormatter;

    invoke-direct {v0}, Lcom/github/mikephil/charting/formatter/PercentFormatter;-><init>()V

    invoke-virtual {p1, v0}, Lcom/github/mikephil/charting/data/DataSet;->setValueFormatter(Lcom/github/mikephil/charting/formatter/ValueFormatter;)V

    goto/16 :goto_1

    :cond_8
    const-string v1, "date"

    .line 70
    invoke-virtual {v1, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v1

    if-eqz v1, :cond_c

    const-string v0, "valueFormatterPattern"

    .line 71
    invoke-interface {p2, v0}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v2

    const-wide/16 v0, 0x0

    .line 74
    sget-object v3, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v4, "since"

    invoke-static {p2, v3, v4}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v3

    if-eqz v3, :cond_9

    .line 75
    invoke-interface {p2, v4}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v0

    double-to-long v0, v0

    :cond_9
    move-wide v3, v0

    .line 78
    sget-object v0, Ljava/util/concurrent/TimeUnit;->MILLISECONDS:Ljava/util/concurrent/TimeUnit;

    .line 80
    sget-object v1, Lcom/facebook/react/bridge/ReadableType;->String:Lcom/facebook/react/bridge/ReadableType;

    const-string v5, "timeUnit"

    invoke-static {p2, v1, v5}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v1

    if-eqz v1, :cond_a

    .line 81
    invoke-interface {p2, v5}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v0

    invoke-virtual {v0}, Ljava/lang/String;->toUpperCase()Ljava/lang/String;

    move-result-object v0

    invoke-static {v0}, Ljava/util/concurrent/TimeUnit;->valueOf(Ljava/lang/String;)Ljava/util/concurrent/TimeUnit;

    move-result-object v0

    :cond_a
    move-object v5, v0

    .line 84
    invoke-static {}, Ljava/util/Locale;->getDefault()Ljava/util/Locale;

    move-result-object v0

    .line 86
    sget-object v1, Lcom/facebook/react/bridge/ReadableType;->String:Lcom/facebook/react/bridge/ReadableType;

    const-string v6, "locale"

    invoke-static {p2, v1, v6}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v1

    if-eqz v1, :cond_b

    .line 87
    invoke-interface {p2, v6}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v0

    invoke-static {v0}, Ljava/util/Locale;->forLanguageTag(Ljava/lang/String;)Ljava/util/Locale;

    move-result-object v0

    :cond_b
    move-object v6, v0

    .line 90
    new-instance v0, Lcom/github/wuxudong/rncharts/charts/DateFormatter;

    move-object v1, v0

    invoke-direct/range {v1 .. v6}, Lcom/github/wuxudong/rncharts/charts/DateFormatter;-><init>(Ljava/lang/String;JLjava/util/concurrent/TimeUnit;Ljava/util/Locale;)V

    invoke-virtual {p1, v0}, Lcom/github/mikephil/charting/data/DataSet;->setValueFormatter(Lcom/github/mikephil/charting/formatter/ValueFormatter;)V

    goto :goto_1

    :cond_c
    const-string v1, "labelByXValue"

    .line 91
    invoke-virtual {v1, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v1

    if-eqz v1, :cond_e

    const-string v0, "valueFormatterLabels"

    .line 92
    invoke-interface {p2, v0}, Lcom/facebook/react/bridge/ReadableMap;->getArray(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableArray;

    move-result-object v0

    .line 94
    new-instance v1, Ljava/util/HashMap;

    invoke-direct {v1}, Ljava/util/HashMap;-><init>()V

    const/4 v2, 0x0

    .line 95
    :goto_0
    invoke-interface {v0}, Lcom/facebook/react/bridge/ReadableArray;->size()I

    move-result v3

    if-ge v2, v3, :cond_d

    .line 96
    invoke-interface {v0, v2}, Lcom/facebook/react/bridge/ReadableArray;->getMap(I)Lcom/facebook/react/bridge/ReadableMap;

    move-result-object v3

    const-string v4, "x"

    .line 97
    invoke-interface {v3, v4}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v4

    double-to-float v4, v4

    invoke-static {v4}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    move-result-object v4

    const-string v5, "label"

    invoke-interface {v3, v5}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v3

    invoke-interface {v1, v4, v3}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    add-int/lit8 v2, v2, 0x1

    goto :goto_0

    .line 100
    :cond_d
    new-instance v0, Lcom/github/wuxudong/rncharts/charts/LabelByXValueFormatter;

    invoke-direct {v0, v1}, Lcom/github/wuxudong/rncharts/charts/LabelByXValueFormatter;-><init>(Ljava/util/Map;)V

    invoke-virtual {p1, v0}, Lcom/github/mikephil/charting/data/DataSet;->setValueFormatter(Lcom/github/mikephil/charting/formatter/ValueFormatter;)V

    goto :goto_1

    .line 102
    :cond_e
    new-instance v1, Lcom/github/wuxudong/rncharts/charts/CustomFormatter;

    invoke-direct {v1, v0}, Lcom/github/wuxudong/rncharts/charts/CustomFormatter;-><init>(Ljava/lang/String;)V

    invoke-virtual {p1, v1}, Lcom/github/mikephil/charting/data/DataSet;->setValueFormatter(Lcom/github/mikephil/charting/formatter/ValueFormatter;)V

    goto :goto_1

    .line 104
    :cond_f
    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->Array:Lcom/facebook/react/bridge/ReadableType;

    invoke-static {p2, v0, v1}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_10

    .line 105
    new-instance v0, Lcom/github/wuxudong/rncharts/charts/IndexValueFormatter;

    invoke-interface {p2, v1}, Lcom/facebook/react/bridge/ReadableMap;->getArray(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableArray;

    move-result-object v1

    invoke-static {v1}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->convertToStringArray(Lcom/facebook/react/bridge/ReadableArray;)[Ljava/lang/String;

    move-result-object v1

    invoke-direct {v0, v1}, Lcom/github/wuxudong/rncharts/charts/IndexValueFormatter;-><init>([Ljava/lang/String;)V

    invoke-virtual {p1, v0}, Lcom/github/mikephil/charting/data/DataSet;->setValueFormatter(Lcom/github/mikephil/charting/formatter/ValueFormatter;)V

    .line 108
    :cond_10
    :goto_1
    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->String:Lcom/facebook/react/bridge/ReadableType;

    const-string v1, "axisDependency"

    invoke-static {p2, v0, v1}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_11

    .line 109
    invoke-interface {p2, v1}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v0

    sget-object v1, Ljava/util/Locale;->ENGLISH:Ljava/util/Locale;

    invoke-virtual {v0, v1}, Ljava/lang/String;->toUpperCase(Ljava/util/Locale;)Ljava/lang/String;

    move-result-object v0

    invoke-static {v0}, Lcom/github/mikephil/charting/components/YAxis$AxisDependency;->valueOf(Ljava/lang/String;)Lcom/github/mikephil/charting/components/YAxis$AxisDependency;

    move-result-object v0

    invoke-virtual {p1, v0}, Lcom/github/mikephil/charting/data/DataSet;->setAxisDependency(Lcom/github/mikephil/charting/components/YAxis$AxisDependency;)V

    .line 112
    :cond_11
    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->String:Lcom/facebook/react/bridge/ReadableType;

    const-string v1, "fontFamily"

    invoke-static {p2, v0, v1}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_12

    .line 113
    invoke-static {p0, p2}, Lcom/github/wuxudong/rncharts/utils/TypefaceUtils;->getTypeface(Lcom/github/mikephil/charting/charts/Chart;Lcom/facebook/react/bridge/ReadableMap;)Landroid/graphics/Typeface;

    move-result-object p0

    invoke-virtual {p1, p0}, Lcom/github/mikephil/charting/data/DataSet;->setValueTypeface(Landroid/graphics/Typeface;)V

    :cond_12
    return-void
.end method

.method public static commonLineRadarConfig(Lcom/github/mikephil/charting/data/LineRadarDataSet;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 6

    .line 141
    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->Map:Lcom/facebook/react/bridge/ReadableType;

    const-string v1, "fillGradient"

    invoke-static {p1, v0, v1}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v0

    const-string v2, "fillAlpha"

    if-eqz v0, :cond_8

    .line 142
    invoke-interface {p1, v1}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    move-result-object v0

    const-string v3, "colors"

    invoke-interface {v0, v3}, Lcom/facebook/react/bridge/ReadableMap;->getArray(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableArray;

    move-result-object v0

    invoke-static {v0}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->convertToIntArray(Lcom/facebook/react/bridge/ReadableArray;)[I

    move-result-object v0

    .line 144
    sget-object v3, Landroid/graphics/drawable/GradientDrawable$Orientation;->BOTTOM_TOP:Landroid/graphics/drawable/GradientDrawable$Orientation;

    .line 146
    invoke-interface {p1, v1}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    move-result-object v1

    const-string v4, "orientation"

    invoke-interface {v1, v4}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v1

    invoke-virtual {v1}, Ljava/lang/String;->hashCode()I

    const/4 v4, -0x1

    invoke-virtual {v1}, Ljava/lang/String;->hashCode()I

    move-result v5

    sparse-switch v5, :sswitch_data_0

    goto/16 :goto_0

    :sswitch_0
    const-string v5, "TOP_BOTTOM"

    invoke-virtual {v1, v5}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v1

    if-nez v1, :cond_0

    goto :goto_0

    :cond_0
    const/4 v4, 0x7

    goto :goto_0

    :sswitch_1
    const-string v5, "TR_BL"

    invoke-virtual {v1, v5}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v1

    if-nez v1, :cond_1

    goto :goto_0

    :cond_1
    const/4 v4, 0x6

    goto :goto_0

    :sswitch_2
    const-string v5, "TL_BR"

    invoke-virtual {v1, v5}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v1

    if-nez v1, :cond_2

    goto :goto_0

    :cond_2
    const/4 v4, 0x5

    goto :goto_0

    :sswitch_3
    const-string v5, "BR_TL"

    invoke-virtual {v1, v5}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v1

    if-nez v1, :cond_3

    goto :goto_0

    :cond_3
    const/4 v4, 0x4

    goto :goto_0

    :sswitch_4
    const-string v5, "BL_TR"

    invoke-virtual {v1, v5}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v1

    if-nez v1, :cond_4

    goto :goto_0

    :cond_4
    const/4 v4, 0x3

    goto :goto_0

    :sswitch_5
    const-string v5, "LEFT_RIGHT"

    invoke-virtual {v1, v5}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v1

    if-nez v1, :cond_5

    goto :goto_0

    :cond_5
    const/4 v4, 0x2

    goto :goto_0

    :sswitch_6
    const-string v5, "RIGHT_LEFT"

    invoke-virtual {v1, v5}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v1

    if-nez v1, :cond_6

    goto :goto_0

    :cond_6
    const/4 v4, 0x1

    goto :goto_0

    :sswitch_7
    const-string v5, "BOTTOM_TOP"

    invoke-virtual {v1, v5}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v1

    if-nez v1, :cond_7

    goto :goto_0

    :cond_7
    const/4 v4, 0x0

    :goto_0
    packed-switch v4, :pswitch_data_0

    goto :goto_1

    .line 148
    :pswitch_0
    sget-object v3, Landroid/graphics/drawable/GradientDrawable$Orientation;->TOP_BOTTOM:Landroid/graphics/drawable/GradientDrawable$Orientation;

    goto :goto_1

    .line 151
    :pswitch_1
    sget-object v3, Landroid/graphics/drawable/GradientDrawable$Orientation;->TR_BL:Landroid/graphics/drawable/GradientDrawable$Orientation;

    goto :goto_1

    .line 169
    :pswitch_2
    sget-object v3, Landroid/graphics/drawable/GradientDrawable$Orientation;->TL_BR:Landroid/graphics/drawable/GradientDrawable$Orientation;

    goto :goto_1

    .line 157
    :pswitch_3
    sget-object v3, Landroid/graphics/drawable/GradientDrawable$Orientation;->BR_TL:Landroid/graphics/drawable/GradientDrawable$Orientation;

    goto :goto_1

    .line 163
    :pswitch_4
    sget-object v3, Landroid/graphics/drawable/GradientDrawable$Orientation;->BL_TR:Landroid/graphics/drawable/GradientDrawable$Orientation;

    goto :goto_1

    .line 166
    :pswitch_5
    sget-object v3, Landroid/graphics/drawable/GradientDrawable$Orientation;->LEFT_RIGHT:Landroid/graphics/drawable/GradientDrawable$Orientation;

    goto :goto_1

    .line 154
    :pswitch_6
    sget-object v3, Landroid/graphics/drawable/GradientDrawable$Orientation;->RIGHT_LEFT:Landroid/graphics/drawable/GradientDrawable$Orientation;

    goto :goto_1

    .line 160
    :pswitch_7
    sget-object v3, Landroid/graphics/drawable/GradientDrawable$Orientation;->BOTTOM_TOP:Landroid/graphics/drawable/GradientDrawable$Orientation;

    .line 173
    :goto_1
    new-instance v1, Landroid/graphics/drawable/GradientDrawable;

    invoke-direct {v1, v3, v0}, Landroid/graphics/drawable/GradientDrawable;-><init>(Landroid/graphics/drawable/GradientDrawable$Orientation;[I)V

    const/4 v0, 0x0

    .line 176
    invoke-virtual {v1, v0}, Landroid/graphics/drawable/GradientDrawable;->setCornerRadius(F)V

    .line 177
    invoke-interface {p1, v2}, Lcom/facebook/react/bridge/ReadableMap;->getInt(Ljava/lang/String;)I

    move-result v0

    invoke-virtual {v1, v0}, Landroid/graphics/drawable/GradientDrawable;->setAlpha(I)V

    .line 178
    invoke-virtual {p0, v1}, Lcom/github/mikephil/charting/data/LineRadarDataSet;->setFillDrawable(Landroid/graphics/drawable/Drawable;)V

    goto :goto_2

    .line 179
    :cond_8
    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v1, "fillColor"

    invoke-static {p1, v0, v1}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_9

    .line 180
    invoke-interface {p1, v1}, Lcom/facebook/react/bridge/ReadableMap;->getInt(Ljava/lang/String;)I

    move-result v0

    invoke-virtual {p0, v0}, Lcom/github/mikephil/charting/data/LineRadarDataSet;->setFillColor(I)V

    .line 182
    :cond_9
    :goto_2
    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    invoke-static {p1, v0, v2}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_a

    .line 183
    invoke-interface {p1, v2}, Lcom/facebook/react/bridge/ReadableMap;->getInt(Ljava/lang/String;)I

    move-result v0

    invoke-virtual {p0, v0}, Lcom/github/mikephil/charting/data/LineRadarDataSet;->setFillAlpha(I)V

    .line 186
    :cond_a
    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->Boolean:Lcom/facebook/react/bridge/ReadableType;

    const-string v1, "drawFilled"

    invoke-static {p1, v0, v1}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_b

    .line 187
    invoke-interface {p1, v1}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    move-result v0

    invoke-virtual {p0, v0}, Lcom/github/mikephil/charting/data/LineRadarDataSet;->setDrawFilled(Z)V

    .line 189
    :cond_b
    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v1, "lineWidth"

    invoke-static {p1, v0, v1}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_c

    .line 190
    invoke-interface {p1, v1}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v0

    double-to-float p1, v0

    const v0, 0x3e4ccccd    # 0.2f

    cmpl-float v0, p1, v0

    if-ltz v0, :cond_c

    const/high16 v0, 0x41200000    # 10.0f

    cmpg-float v0, p1, v0

    if-gez v0, :cond_c

    .line 192
    invoke-virtual {p0, p1}, Lcom/github/mikephil/charting/data/LineRadarDataSet;->setLineWidth(F)V

    :cond_c
    return-void

    :sswitch_data_0
    .sparse-switch
        -0x474c0adf -> :sswitch_7
        -0x340c9b96 -> :sswitch_6
        -0x19e09c3c -> :sswitch_5
        0x3c60a93 -> :sswitch_4
        0x3c8c4c7 -> :sswitch_3
        0x4c3af77 -> :sswitch_2
        0x4c669ab -> :sswitch_1
        0x7625f075 -> :sswitch_0
    .end sparse-switch

    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_7
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public static commonLineScatterCandleRadarConfig(Lcom/github/mikephil/charting/data/LineScatterCandleRadarDataSet;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 2

    .line 125
    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->Boolean:Lcom/facebook/react/bridge/ReadableType;

    const-string v1, "drawHighlightIndicators"

    invoke-static {p1, v0, v1}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_0

    .line 126
    invoke-interface {p1, v1}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    move-result v0

    invoke-virtual {p0, v0}, Lcom/github/mikephil/charting/data/LineScatterCandleRadarDataSet;->setDrawHighlightIndicators(Z)V

    .line 128
    :cond_0
    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->Boolean:Lcom/facebook/react/bridge/ReadableType;

    const-string v1, "drawVerticalHighlightIndicator"

    invoke-static {p1, v0, v1}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_1

    .line 129
    invoke-interface {p1, v1}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    move-result v0

    invoke-virtual {p0, v0}, Lcom/github/mikephil/charting/data/LineScatterCandleRadarDataSet;->setDrawVerticalHighlightIndicator(Z)V

    .line 131
    :cond_1
    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->Boolean:Lcom/facebook/react/bridge/ReadableType;

    const-string v1, "drawHorizontalHighlightIndicator"

    invoke-static {p1, v0, v1}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_2

    .line 132
    invoke-interface {p1, v1}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    move-result v0

    invoke-virtual {p0, v0}, Lcom/github/mikephil/charting/data/LineScatterCandleRadarDataSet;->setDrawHorizontalHighlightIndicator(Z)V

    .line 134
    :cond_2
    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    const-string v1, "highlightLineWidth"

    invoke-static {p1, v0, v1}, Lcom/github/wuxudong/rncharts/utils/BridgeUtils;->validate(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableType;Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_3

    .line 135
    invoke-interface {p1, v1}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    move-result-wide v0

    double-to-float p1, v0

    invoke-virtual {p0, p1}, Lcom/github/mikephil/charting/data/LineScatterCandleRadarDataSet;->setHighlightLineWidth(F)V

    :cond_3
    return-void
.end method
