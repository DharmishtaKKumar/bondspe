.class public final Lexpo/modules/kotlin/functions/AsyncFunctionBuilder;
.super Ljava/lang/Object;
.source "AsyncFunctionBuilder.kt"


# annotations
.annotation system Ldalvik/annotation/SourceDebugExtension;
    value = "SMAP\nAsyncFunctionBuilder.kt\nKotlin\n*S Kotlin\n*F\n+ 1 AsyncFunctionBuilder.kt\nexpo/modules/kotlin/functions/AsyncFunctionBuilder\n*L\n1#1,171:1\n20#1,2:172\n30#1,2:174\n40#1,2:176\n50#1,2:178\n60#1,2:180\n70#1,2:182\n80#1,2:184\n90#1,2:186\n100#1,2:188\n*S KotlinDebug\n*F\n+ 1 AsyncFunctionBuilder.kt\nexpo/modules/kotlin/functions/AsyncFunctionBuilder\n*L\n17#1:172,2\n27#1:174,2\n37#1:176,2\n47#1:178,2\n57#1:180,2\n67#1:182,2\n77#1:184,2\n87#1:186,2\n97#1:188,2\n*E\n"
.end annotation

.annotation runtime Lkotlin/Metadata;
    d1 = {
        "\u0000z\n\u0002\u0018\u0002\n\u0002\u0010\u0000\n\u0000\n\u0002\u0010\u000e\n\u0002\u0008\u0002\n\u0002\u0018\u0002\n\u0002\u0008\t\n\u0002\u0010\u0002\n\u0002\u0008\u0002\n\u0002\u0018\u0002\n\u0002\u0018\u0002\n\u0002\u0008\u0002\n\u0002\u0018\u0002\n\u0002\u0018\u0002\n\u0002\u0008\u0003\n\u0002\u0018\u0002\n\u0002\u0008\u0003\n\u0002\u0018\u0002\n\u0002\u0008\u0003\n\u0002\u0018\u0002\n\u0002\u0008\u0003\n\u0002\u0018\u0002\n\u0002\u0008\u0003\n\u0002\u0018\u0002\n\u0002\u0008\u0003\n\u0002\u0018\u0002\n\u0002\u0008\u0003\n\u0002\u0018\u0002\n\u0002\u0008\u0003\n\u0002\u0018\u0002\n\u0002\u0008\u0003\u0018\u00002\u00020\u0001B\r\u0012\u0006\u0010\u0002\u001a\u00020\u0003\u00a2\u0006\u0002\u0010\u0004J9\u0010\u000f\u001a\u00020\u0010\"\u0006\u0008\u0000\u0010\u0011\u0018\u00012\u001e\u0008\u0004\u0010\u0012\u001a\u0018\u0008\u0001\u0012\n\u0012\u0008\u0012\u0004\u0012\u0002H\u00110\u0014\u0012\u0006\u0012\u0004\u0018\u00010\u00010\u0013H\u0086\u0008\u00f8\u0001\u0000\u00a2\u0006\u0002\u0010\u0015JV\u0010\u000f\u001a\u00020\u0010\"\u0006\u0008\u0000\u0010\u0011\u0018\u0001\"\u0006\u0008\u0001\u0010\u0016\u0018\u000123\u0008\u0004\u0010\u0012\u001a-\u0008\u0001\u0012\u0013\u0012\u0011H\u0016\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(\u0019\u0012\n\u0012\u0008\u0012\u0004\u0012\u0002H\u00110\u0014\u0012\u0006\u0012\u0004\u0018\u00010\u00010\u0017H\u0086\u0008\u00f8\u0001\u0000\u00a2\u0006\u0002\u0010\u001aJs\u0010\u000f\u001a\u00020\u0010\"\u0006\u0008\u0000\u0010\u0011\u0018\u0001\"\u0006\u0008\u0001\u0010\u0016\u0018\u0001\"\u0006\u0008\u0002\u0010\u001b\u0018\u00012H\u0008\u0004\u0010\u0012\u001aB\u0008\u0001\u0012\u0013\u0012\u0011H\u0016\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(\u0019\u0012\u0013\u0012\u0011H\u001b\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(\u001d\u0012\n\u0012\u0008\u0012\u0004\u0012\u0002H\u00110\u0014\u0012\u0006\u0012\u0004\u0018\u00010\u00010\u001cH\u0086\u0008\u00f8\u0001\u0000\u00a2\u0006\u0002\u0010\u001eJ\u0090\u0001\u0010\u000f\u001a\u00020\u0010\"\u0006\u0008\u0000\u0010\u0011\u0018\u0001\"\u0006\u0008\u0001\u0010\u0016\u0018\u0001\"\u0006\u0008\u0002\u0010\u001b\u0018\u0001\"\u0006\u0008\u0003\u0010\u001f\u0018\u00012]\u0008\u0004\u0010\u0012\u001aW\u0008\u0001\u0012\u0013\u0012\u0011H\u0016\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(\u0019\u0012\u0013\u0012\u0011H\u001b\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(\u001d\u0012\u0013\u0012\u0011H\u001f\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(!\u0012\n\u0012\u0008\u0012\u0004\u0012\u0002H\u00110\u0014\u0012\u0006\u0012\u0004\u0018\u00010\u00010 H\u0086\u0008\u00f8\u0001\u0000\u00a2\u0006\u0002\u0010\"J\u00ad\u0001\u0010\u000f\u001a\u00020\u0010\"\u0006\u0008\u0000\u0010\u0011\u0018\u0001\"\u0006\u0008\u0001\u0010\u0016\u0018\u0001\"\u0006\u0008\u0002\u0010\u001b\u0018\u0001\"\u0006\u0008\u0003\u0010\u001f\u0018\u0001\"\u0006\u0008\u0004\u0010#\u0018\u00012r\u0008\u0004\u0010\u0012\u001al\u0008\u0001\u0012\u0013\u0012\u0011H\u0016\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(\u0019\u0012\u0013\u0012\u0011H\u001b\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(\u001d\u0012\u0013\u0012\u0011H\u001f\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(!\u0012\u0013\u0012\u0011H#\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(%\u0012\n\u0012\u0008\u0012\u0004\u0012\u0002H\u00110\u0014\u0012\u0006\u0012\u0004\u0018\u00010\u00010$H\u0086\u0008\u00f8\u0001\u0000\u00a2\u0006\u0002\u0010&J\u00cc\u0001\u0010\u000f\u001a\u00020\u0010\"\u0006\u0008\u0000\u0010\u0011\u0018\u0001\"\u0006\u0008\u0001\u0010\u0016\u0018\u0001\"\u0006\u0008\u0002\u0010\u001b\u0018\u0001\"\u0006\u0008\u0003\u0010\u001f\u0018\u0001\"\u0006\u0008\u0004\u0010#\u0018\u0001\"\u0006\u0008\u0005\u0010\'\u0018\u00012\u0088\u0001\u0008\u0004\u0010\u0012\u001a\u0081\u0001\u0008\u0001\u0012\u0013\u0012\u0011H\u0016\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(\u0019\u0012\u0013\u0012\u0011H\u001b\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(\u001d\u0012\u0013\u0012\u0011H\u001f\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(!\u0012\u0013\u0012\u0011H#\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(%\u0012\u0013\u0012\u0011H\'\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008()\u0012\n\u0012\u0008\u0012\u0004\u0012\u0002H\u00110\u0014\u0012\u0006\u0012\u0004\u0018\u00010\u00010(H\u0086\u0008\u00f8\u0001\u0000\u00a2\u0006\u0002\u0010*J\u00e9\u0001\u0010\u000f\u001a\u00020\u0010\"\u0006\u0008\u0000\u0010\u0011\u0018\u0001\"\u0006\u0008\u0001\u0010\u0016\u0018\u0001\"\u0006\u0008\u0002\u0010\u001b\u0018\u0001\"\u0006\u0008\u0003\u0010\u001f\u0018\u0001\"\u0006\u0008\u0004\u0010#\u0018\u0001\"\u0006\u0008\u0005\u0010\'\u0018\u0001\"\u0006\u0008\u0006\u0010+\u0018\u00012\u009d\u0001\u0008\u0004\u0010\u0012\u001a\u0096\u0001\u0008\u0001\u0012\u0013\u0012\u0011H\u0016\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(\u0019\u0012\u0013\u0012\u0011H\u001b\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(\u001d\u0012\u0013\u0012\u0011H\u001f\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(!\u0012\u0013\u0012\u0011H#\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(%\u0012\u0013\u0012\u0011H\'\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008()\u0012\u0013\u0012\u0011H+\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(-\u0012\n\u0012\u0008\u0012\u0004\u0012\u0002H\u00110\u0014\u0012\u0006\u0012\u0004\u0018\u00010\u00010,H\u0086\u0008\u00f8\u0001\u0000\u00a2\u0006\u0002\u0010.J\u0086\u0002\u0010\u000f\u001a\u00020\u0010\"\u0006\u0008\u0000\u0010\u0011\u0018\u0001\"\u0006\u0008\u0001\u0010\u0016\u0018\u0001\"\u0006\u0008\u0002\u0010\u001b\u0018\u0001\"\u0006\u0008\u0003\u0010\u001f\u0018\u0001\"\u0006\u0008\u0004\u0010#\u0018\u0001\"\u0006\u0008\u0005\u0010\'\u0018\u0001\"\u0006\u0008\u0006\u0010+\u0018\u0001\"\u0006\u0008\u0007\u0010/\u0018\u00012\u00b2\u0001\u0008\u0004\u0010\u0012\u001a\u00ab\u0001\u0008\u0001\u0012\u0013\u0012\u0011H\u0016\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(\u0019\u0012\u0013\u0012\u0011H\u001b\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(\u001d\u0012\u0013\u0012\u0011H\u001f\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(!\u0012\u0013\u0012\u0011H#\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(%\u0012\u0013\u0012\u0011H\'\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008()\u0012\u0013\u0012\u0011H+\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(-\u0012\u0013\u0012\u0011H/\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(1\u0012\n\u0012\u0008\u0012\u0004\u0012\u0002H\u00110\u0014\u0012\u0006\u0012\u0004\u0018\u00010\u000100H\u0086\u0008\u00f8\u0001\u0000\u00a2\u0006\u0002\u00102J\u00a3\u0002\u0010\u000f\u001a\u00020\u0010\"\u0006\u0008\u0000\u0010\u0011\u0018\u0001\"\u0006\u0008\u0001\u0010\u0016\u0018\u0001\"\u0006\u0008\u0002\u0010\u001b\u0018\u0001\"\u0006\u0008\u0003\u0010\u001f\u0018\u0001\"\u0006\u0008\u0004\u0010#\u0018\u0001\"\u0006\u0008\u0005\u0010\'\u0018\u0001\"\u0006\u0008\u0006\u0010+\u0018\u0001\"\u0006\u0008\u0007\u0010/\u0018\u0001\"\u0006\u0008\u0008\u00103\u0018\u00012\u00c7\u0001\u0008\u0004\u0010\u0012\u001a\u00c0\u0001\u0008\u0001\u0012\u0013\u0012\u0011H\u0016\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(\u0019\u0012\u0013\u0012\u0011H\u001b\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(\u001d\u0012\u0013\u0012\u0011H\u001f\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(!\u0012\u0013\u0012\u0011H#\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(%\u0012\u0013\u0012\u0011H\'\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008()\u0012\u0013\u0012\u0011H+\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(-\u0012\u0013\u0012\u0011H/\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(1\u0012\u0013\u0012\u0011H3\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(5\u0012\n\u0012\u0008\u0012\u0004\u0012\u0002H\u00110\u0014\u0012\u0006\u0012\u0004\u0018\u00010\u000104H\u0086\u0008\u00f8\u0001\u0000\u00a2\u0006\u0002\u00106J\u0019\u00107\u001a\u000e\u0012\u0004\u0012\u00020\u0003\u0012\u0004\u0012\u00020\u000608H\u0000\u00a2\u0006\u0002\u00089J9\u0010:\u001a\u00020\u0010\"\u0006\u0008\u0000\u0010\u0011\u0018\u00012\u001e\u0008\u0004\u0010\u0012\u001a\u0018\u0008\u0001\u0012\n\u0012\u0008\u0012\u0004\u0012\u0002H\u00110\u0014\u0012\u0006\u0012\u0004\u0018\u00010\u00010\u0013H\u0087\u0008\u00f8\u0001\u0000\u00a2\u0006\u0002\u0010\u0015JV\u0010:\u001a\u00020\u0010\"\u0006\u0008\u0000\u0010\u0011\u0018\u0001\"\u0006\u0008\u0001\u0010\u0016\u0018\u000123\u0008\u0004\u0010\u0012\u001a-\u0008\u0001\u0012\u0013\u0012\u0011H\u0016\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(\u0019\u0012\n\u0012\u0008\u0012\u0004\u0012\u0002H\u00110\u0014\u0012\u0006\u0012\u0004\u0018\u00010\u00010\u0017H\u0087\u0008\u00f8\u0001\u0000\u00a2\u0006\u0002\u0010\u001aJs\u0010:\u001a\u00020\u0010\"\u0006\u0008\u0000\u0010\u0011\u0018\u0001\"\u0006\u0008\u0001\u0010\u0016\u0018\u0001\"\u0006\u0008\u0002\u0010\u001b\u0018\u00012H\u0008\u0004\u0010\u0012\u001aB\u0008\u0001\u0012\u0013\u0012\u0011H\u0016\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(\u0019\u0012\u0013\u0012\u0011H\u001b\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(\u001d\u0012\n\u0012\u0008\u0012\u0004\u0012\u0002H\u00110\u0014\u0012\u0006\u0012\u0004\u0018\u00010\u00010\u001cH\u0087\u0008\u00f8\u0001\u0000\u00a2\u0006\u0002\u0010\u001eJ\u0090\u0001\u0010:\u001a\u00020\u0010\"\u0006\u0008\u0000\u0010\u0011\u0018\u0001\"\u0006\u0008\u0001\u0010\u0016\u0018\u0001\"\u0006\u0008\u0002\u0010\u001b\u0018\u0001\"\u0006\u0008\u0003\u0010\u001f\u0018\u00012]\u0008\u0004\u0010\u0012\u001aW\u0008\u0001\u0012\u0013\u0012\u0011H\u0016\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(\u0019\u0012\u0013\u0012\u0011H\u001b\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(\u001d\u0012\u0013\u0012\u0011H\u001f\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(!\u0012\n\u0012\u0008\u0012\u0004\u0012\u0002H\u00110\u0014\u0012\u0006\u0012\u0004\u0018\u00010\u00010 H\u0087\u0008\u00f8\u0001\u0000\u00a2\u0006\u0002\u0010\"J\u00ad\u0001\u0010:\u001a\u00020\u0010\"\u0006\u0008\u0000\u0010\u0011\u0018\u0001\"\u0006\u0008\u0001\u0010\u0016\u0018\u0001\"\u0006\u0008\u0002\u0010\u001b\u0018\u0001\"\u0006\u0008\u0003\u0010\u001f\u0018\u0001\"\u0006\u0008\u0004\u0010#\u0018\u00012r\u0008\u0004\u0010\u0012\u001al\u0008\u0001\u0012\u0013\u0012\u0011H\u0016\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(\u0019\u0012\u0013\u0012\u0011H\u001b\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(\u001d\u0012\u0013\u0012\u0011H\u001f\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(!\u0012\u0013\u0012\u0011H#\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(%\u0012\n\u0012\u0008\u0012\u0004\u0012\u0002H\u00110\u0014\u0012\u0006\u0012\u0004\u0018\u00010\u00010$H\u0087\u0008\u00f8\u0001\u0000\u00a2\u0006\u0002\u0010&J\u00cc\u0001\u0010:\u001a\u00020\u0010\"\u0006\u0008\u0000\u0010\u0011\u0018\u0001\"\u0006\u0008\u0001\u0010\u0016\u0018\u0001\"\u0006\u0008\u0002\u0010\u001b\u0018\u0001\"\u0006\u0008\u0003\u0010\u001f\u0018\u0001\"\u0006\u0008\u0004\u0010#\u0018\u0001\"\u0006\u0008\u0005\u0010\'\u0018\u00012\u0088\u0001\u0008\u0004\u0010\u0012\u001a\u0081\u0001\u0008\u0001\u0012\u0013\u0012\u0011H\u0016\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(\u0019\u0012\u0013\u0012\u0011H\u001b\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(\u001d\u0012\u0013\u0012\u0011H\u001f\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(!\u0012\u0013\u0012\u0011H#\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(%\u0012\u0013\u0012\u0011H\'\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008()\u0012\n\u0012\u0008\u0012\u0004\u0012\u0002H\u00110\u0014\u0012\u0006\u0012\u0004\u0018\u00010\u00010(H\u0087\u0008\u00f8\u0001\u0000\u00a2\u0006\u0002\u0010*J\u00e9\u0001\u0010:\u001a\u00020\u0010\"\u0006\u0008\u0000\u0010\u0011\u0018\u0001\"\u0006\u0008\u0001\u0010\u0016\u0018\u0001\"\u0006\u0008\u0002\u0010\u001b\u0018\u0001\"\u0006\u0008\u0003\u0010\u001f\u0018\u0001\"\u0006\u0008\u0004\u0010#\u0018\u0001\"\u0006\u0008\u0005\u0010\'\u0018\u0001\"\u0006\u0008\u0006\u0010+\u0018\u00012\u009d\u0001\u0008\u0004\u0010\u0012\u001a\u0096\u0001\u0008\u0001\u0012\u0013\u0012\u0011H\u0016\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(\u0019\u0012\u0013\u0012\u0011H\u001b\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(\u001d\u0012\u0013\u0012\u0011H\u001f\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(!\u0012\u0013\u0012\u0011H#\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(%\u0012\u0013\u0012\u0011H\'\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008()\u0012\u0013\u0012\u0011H+\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(-\u0012\n\u0012\u0008\u0012\u0004\u0012\u0002H\u00110\u0014\u0012\u0006\u0012\u0004\u0018\u00010\u00010,H\u0087\u0008\u00f8\u0001\u0000\u00a2\u0006\u0002\u0010.J\u0086\u0002\u0010:\u001a\u00020\u0010\"\u0006\u0008\u0000\u0010\u0011\u0018\u0001\"\u0006\u0008\u0001\u0010\u0016\u0018\u0001\"\u0006\u0008\u0002\u0010\u001b\u0018\u0001\"\u0006\u0008\u0003\u0010\u001f\u0018\u0001\"\u0006\u0008\u0004\u0010#\u0018\u0001\"\u0006\u0008\u0005\u0010\'\u0018\u0001\"\u0006\u0008\u0006\u0010+\u0018\u0001\"\u0006\u0008\u0007\u0010/\u0018\u00012\u00b2\u0001\u0008\u0004\u0010\u0012\u001a\u00ab\u0001\u0008\u0001\u0012\u0013\u0012\u0011H\u0016\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(\u0019\u0012\u0013\u0012\u0011H\u001b\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(\u001d\u0012\u0013\u0012\u0011H\u001f\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(!\u0012\u0013\u0012\u0011H#\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(%\u0012\u0013\u0012\u0011H\'\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008()\u0012\u0013\u0012\u0011H+\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(-\u0012\u0013\u0012\u0011H/\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(1\u0012\n\u0012\u0008\u0012\u0004\u0012\u0002H\u00110\u0014\u0012\u0006\u0012\u0004\u0018\u00010\u000100H\u0087\u0008\u00f8\u0001\u0000\u00a2\u0006\u0002\u00102J\u00a3\u0002\u0010:\u001a\u00020\u0010\"\u0006\u0008\u0000\u0010\u0011\u0018\u0001\"\u0006\u0008\u0001\u0010\u0016\u0018\u0001\"\u0006\u0008\u0002\u0010\u001b\u0018\u0001\"\u0006\u0008\u0003\u0010\u001f\u0018\u0001\"\u0006\u0008\u0004\u0010#\u0018\u0001\"\u0006\u0008\u0005\u0010\'\u0018\u0001\"\u0006\u0008\u0006\u0010+\u0018\u0001\"\u0006\u0008\u0007\u0010/\u0018\u0001\"\u0006\u0008\u0008\u00103\u0018\u00012\u00c7\u0001\u0008\u0004\u0010\u0012\u001a\u00c0\u0001\u0008\u0001\u0012\u0013\u0012\u0011H\u0016\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(\u0019\u0012\u0013\u0012\u0011H\u001b\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(\u001d\u0012\u0013\u0012\u0011H\u001f\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(!\u0012\u0013\u0012\u0011H#\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(%\u0012\u0013\u0012\u0011H\'\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008()\u0012\u0013\u0012\u0011H+\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(-\u0012\u0013\u0012\u0011H/\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(1\u0012\u0013\u0012\u0011H3\u00a2\u0006\u000c\u0008\u0018\u0012\u0008\u0008\u0002\u0012\u0004\u0008\u0008(5\u0012\n\u0012\u0008\u0012\u0004\u0012\u0002H\u00110\u0014\u0012\u0006\u0012\u0004\u0018\u00010\u000104H\u0087\u0008\u00f8\u0001\u0000\u00a2\u0006\u0002\u00106R&\u0010\u0005\u001a\u0004\u0018\u00010\u00068\u0000@\u0000X\u0081\u000e\u00a2\u0006\u0014\n\u0000\u0012\u0004\u0008\u0007\u0010\u0008\u001a\u0004\u0008\t\u0010\n\"\u0004\u0008\u000b\u0010\u000cR\u0011\u0010\u0002\u001a\u00020\u0003\u00a2\u0006\u0008\n\u0000\u001a\u0004\u0008\r\u0010\u000e\u0082\u0002\u0004\n\u0002\u0008\u0019\u00a8\u0006;"
    }
    d2 = {
        "Lexpo/modules/kotlin/functions/AsyncFunctionBuilder;",
        "",
        "name",
        "",
        "(Ljava/lang/String;)V",
        "function",
        "Lexpo/modules/kotlin/functions/AnyFunction;",
        "getFunction$annotations",
        "()V",
        "getFunction",
        "()Lexpo/modules/kotlin/functions/AnyFunction;",
        "setFunction",
        "(Lexpo/modules/kotlin/functions/AnyFunction;)V",
        "getName",
        "()Ljava/lang/String;",
        "SuspendBody",
        "",
        "R",
        "block",
        "Lkotlin/Function1;",
        "Lkotlin/coroutines/Continuation;",
        "(Lkotlin/jvm/functions/Function1;)V",
        "P0",
        "Lkotlin/Function2;",
        "Lkotlin/ParameterName;",
        "p0",
        "(Lkotlin/jvm/functions/Function2;)V",
        "P1",
        "Lkotlin/Function3;",
        "p1",
        "(Lkotlin/jvm/functions/Function3;)V",
        "P2",
        "Lkotlin/Function4;",
        "p2",
        "(Lkotlin/jvm/functions/Function4;)V",
        "P3",
        "Lkotlin/Function5;",
        "p3",
        "(Lkotlin/jvm/functions/Function5;)V",
        "P4",
        "Lkotlin/Function6;",
        "p4",
        "(Lkotlin/jvm/functions/Function6;)V",
        "P5",
        "Lkotlin/Function7;",
        "p5",
        "(Lkotlin/jvm/functions/Function7;)V",
        "P6",
        "Lkotlin/Function8;",
        "p6",
        "(Lkotlin/jvm/functions/Function8;)V",
        "P7",
        "Lkotlin/Function9;",
        "p7",
        "(Lkotlin/jvm/functions/Function9;)V",
        "build",
        "Lkotlin/Pair;",
        "build$expo_modules_core_release",
        "suspendBody",
        "expo-modules-core_release"
    }
    k = 0x1
    mv = {
        0x1,
        0x6,
        0x0
    }
    xi = 0x30
.end annotation


# instance fields
.field private function:Lexpo/modules/kotlin/functions/AnyFunction;

.field private final name:Ljava/lang/String;


# direct methods
.method public constructor <init>(Ljava/lang/String;)V
    .locals 1

    const-string v0, "name"

    invoke-static {p1, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    .line 9
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder;->name:Ljava/lang/String;

    return-void
.end method

.method public static synthetic getFunction$annotations()V
    .locals 0

    return-void
.end method


# virtual methods
.method public final synthetic SuspendBody(Lkotlin/jvm/functions/Function1;)V
    .locals 5
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<R:",
            "Ljava/lang/Object;",
            ">(",
            "Lkotlin/jvm/functions/Function1<",
            "-",
            "Lkotlin/coroutines/Continuation<",
            "-TR;>;+",
            "Ljava/lang/Object;",
            ">;)V"
        }
    .end annotation

    const-string v0, "block"

    invoke-static {p1, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    .line 20
    new-instance v0, Lexpo/modules/kotlin/functions/AsyncSuspendFunction;

    invoke-virtual {p0}, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder;->getName()Ljava/lang/String;

    move-result-object v1

    const/4 v2, 0x0

    new-array v2, v2, [Lexpo/modules/kotlin/types/AnyType;

    new-instance v3, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder$SuspendBody$1;

    const/4 v4, 0x0

    invoke-direct {v3, p1, v4}, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder$SuspendBody$1;-><init>(Lkotlin/jvm/functions/Function1;Lkotlin/coroutines/Continuation;)V

    check-cast v3, Lkotlin/jvm/functions/Function3;

    invoke-direct {v0, v1, v2, v3}, Lexpo/modules/kotlin/functions/AsyncSuspendFunction;-><init>(Ljava/lang/String;[Lexpo/modules/kotlin/types/AnyType;Lkotlin/jvm/functions/Function3;)V

    check-cast v0, Lexpo/modules/kotlin/functions/AnyFunction;

    invoke-virtual {p0, v0}, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder;->setFunction(Lexpo/modules/kotlin/functions/AnyFunction;)V

    return-void
.end method

.method public final synthetic SuspendBody(Lkotlin/jvm/functions/Function2;)V
    .locals 6
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<R:",
            "Ljava/lang/Object;",
            "P0:",
            "Ljava/lang/Object;",
            ">(",
            "Lkotlin/jvm/functions/Function2<",
            "-TP0;-",
            "Lkotlin/coroutines/Continuation<",
            "-TR;>;+",
            "Ljava/lang/Object;",
            ">;)V"
        }
    .end annotation

    const-string v0, "block"

    invoke-static {p1, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    .line 30
    new-instance v0, Lexpo/modules/kotlin/functions/AsyncSuspendFunction;

    invoke-virtual {p0}, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder;->getName()Ljava/lang/String;

    move-result-object v1

    const/4 v2, 0x1

    new-array v2, v2, [Lexpo/modules/kotlin/types/AnyType;

    const/4 v3, 0x6

    const-string v4, "P0"

    invoke-static {v3, v4}, Lkotlin/jvm/internal/Intrinsics;->reifiedOperationMarker(ILjava/lang/String;)V

    const/4 v3, 0x0

    invoke-static {v3}, Lexpo/modules/kotlin/types/AnyTypeKt;->toAnyType(Lkotlin/reflect/KType;)Lexpo/modules/kotlin/types/AnyType;

    move-result-object v4

    const/4 v5, 0x0

    aput-object v4, v2, v5

    invoke-static {}, Lkotlin/jvm/internal/Intrinsics;->needClassReification()V

    new-instance v4, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder$SuspendBody$2;

    invoke-direct {v4, p1, v3}, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder$SuspendBody$2;-><init>(Lkotlin/jvm/functions/Function2;Lkotlin/coroutines/Continuation;)V

    check-cast v4, Lkotlin/jvm/functions/Function3;

    invoke-direct {v0, v1, v2, v4}, Lexpo/modules/kotlin/functions/AsyncSuspendFunction;-><init>(Ljava/lang/String;[Lexpo/modules/kotlin/types/AnyType;Lkotlin/jvm/functions/Function3;)V

    check-cast v0, Lexpo/modules/kotlin/functions/AnyFunction;

    invoke-virtual {p0, v0}, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder;->setFunction(Lexpo/modules/kotlin/functions/AnyFunction;)V

    return-void
.end method

.method public final synthetic SuspendBody(Lkotlin/jvm/functions/Function3;)V
    .locals 6
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<R:",
            "Ljava/lang/Object;",
            "P0:",
            "Ljava/lang/Object;",
            "P1:",
            "Ljava/lang/Object;",
            ">(",
            "Lkotlin/jvm/functions/Function3<",
            "-TP0;-TP1;-",
            "Lkotlin/coroutines/Continuation<",
            "-TR;>;+",
            "Ljava/lang/Object;",
            ">;)V"
        }
    .end annotation

    const-string v0, "block"

    invoke-static {p1, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    .line 40
    new-instance v0, Lexpo/modules/kotlin/functions/AsyncSuspendFunction;

    invoke-virtual {p0}, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder;->getName()Ljava/lang/String;

    move-result-object v1

    const/4 v2, 0x1

    new-array v2, v2, [Lexpo/modules/kotlin/types/AnyType;

    const/4 v3, 0x6

    const-string v4, "P0"

    invoke-static {v3, v4}, Lkotlin/jvm/internal/Intrinsics;->reifiedOperationMarker(ILjava/lang/String;)V

    const/4 v3, 0x0

    invoke-static {v3}, Lexpo/modules/kotlin/types/AnyTypeKt;->toAnyType(Lkotlin/reflect/KType;)Lexpo/modules/kotlin/types/AnyType;

    move-result-object v4

    const/4 v5, 0x0

    aput-object v4, v2, v5

    invoke-static {}, Lkotlin/jvm/internal/Intrinsics;->needClassReification()V

    new-instance v4, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder$SuspendBody$3;

    invoke-direct {v4, p1, v3}, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder$SuspendBody$3;-><init>(Lkotlin/jvm/functions/Function3;Lkotlin/coroutines/Continuation;)V

    check-cast v4, Lkotlin/jvm/functions/Function3;

    invoke-direct {v0, v1, v2, v4}, Lexpo/modules/kotlin/functions/AsyncSuspendFunction;-><init>(Ljava/lang/String;[Lexpo/modules/kotlin/types/AnyType;Lkotlin/jvm/functions/Function3;)V

    check-cast v0, Lexpo/modules/kotlin/functions/AnyFunction;

    invoke-virtual {p0, v0}, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder;->setFunction(Lexpo/modules/kotlin/functions/AnyFunction;)V

    return-void
.end method

.method public final synthetic SuspendBody(Lkotlin/jvm/functions/Function4;)V
    .locals 6
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<R:",
            "Ljava/lang/Object;",
            "P0:",
            "Ljava/lang/Object;",
            "P1:",
            "Ljava/lang/Object;",
            "P2:",
            "Ljava/lang/Object;",
            ">(",
            "Lkotlin/jvm/functions/Function4<",
            "-TP0;-TP1;-TP2;-",
            "Lkotlin/coroutines/Continuation<",
            "-TR;>;+",
            "Ljava/lang/Object;",
            ">;)V"
        }
    .end annotation

    const-string v0, "block"

    invoke-static {p1, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    .line 50
    new-instance v0, Lexpo/modules/kotlin/functions/AsyncSuspendFunction;

    invoke-virtual {p0}, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder;->getName()Ljava/lang/String;

    move-result-object v1

    const/4 v2, 0x1

    new-array v2, v2, [Lexpo/modules/kotlin/types/AnyType;

    const/4 v3, 0x6

    const-string v4, "P0"

    invoke-static {v3, v4}, Lkotlin/jvm/internal/Intrinsics;->reifiedOperationMarker(ILjava/lang/String;)V

    const/4 v3, 0x0

    invoke-static {v3}, Lexpo/modules/kotlin/types/AnyTypeKt;->toAnyType(Lkotlin/reflect/KType;)Lexpo/modules/kotlin/types/AnyType;

    move-result-object v4

    const/4 v5, 0x0

    aput-object v4, v2, v5

    invoke-static {}, Lkotlin/jvm/internal/Intrinsics;->needClassReification()V

    new-instance v4, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder$SuspendBody$4;

    invoke-direct {v4, p1, v3}, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder$SuspendBody$4;-><init>(Lkotlin/jvm/functions/Function4;Lkotlin/coroutines/Continuation;)V

    check-cast v4, Lkotlin/jvm/functions/Function3;

    invoke-direct {v0, v1, v2, v4}, Lexpo/modules/kotlin/functions/AsyncSuspendFunction;-><init>(Ljava/lang/String;[Lexpo/modules/kotlin/types/AnyType;Lkotlin/jvm/functions/Function3;)V

    check-cast v0, Lexpo/modules/kotlin/functions/AnyFunction;

    invoke-virtual {p0, v0}, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder;->setFunction(Lexpo/modules/kotlin/functions/AnyFunction;)V

    return-void
.end method

.method public final synthetic SuspendBody(Lkotlin/jvm/functions/Function5;)V
    .locals 6
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<R:",
            "Ljava/lang/Object;",
            "P0:",
            "Ljava/lang/Object;",
            "P1:",
            "Ljava/lang/Object;",
            "P2:",
            "Ljava/lang/Object;",
            "P3:",
            "Ljava/lang/Object;",
            ">(",
            "Lkotlin/jvm/functions/Function5<",
            "-TP0;-TP1;-TP2;-TP3;-",
            "Lkotlin/coroutines/Continuation<",
            "-TR;>;+",
            "Ljava/lang/Object;",
            ">;)V"
        }
    .end annotation

    const-string v0, "block"

    invoke-static {p1, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    .line 60
    new-instance v0, Lexpo/modules/kotlin/functions/AsyncSuspendFunction;

    invoke-virtual {p0}, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder;->getName()Ljava/lang/String;

    move-result-object v1

    const/4 v2, 0x1

    new-array v2, v2, [Lexpo/modules/kotlin/types/AnyType;

    const/4 v3, 0x6

    const-string v4, "P0"

    invoke-static {v3, v4}, Lkotlin/jvm/internal/Intrinsics;->reifiedOperationMarker(ILjava/lang/String;)V

    const/4 v3, 0x0

    invoke-static {v3}, Lexpo/modules/kotlin/types/AnyTypeKt;->toAnyType(Lkotlin/reflect/KType;)Lexpo/modules/kotlin/types/AnyType;

    move-result-object v4

    const/4 v5, 0x0

    aput-object v4, v2, v5

    invoke-static {}, Lkotlin/jvm/internal/Intrinsics;->needClassReification()V

    new-instance v4, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder$SuspendBody$5;

    invoke-direct {v4, p1, v3}, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder$SuspendBody$5;-><init>(Lkotlin/jvm/functions/Function5;Lkotlin/coroutines/Continuation;)V

    check-cast v4, Lkotlin/jvm/functions/Function3;

    invoke-direct {v0, v1, v2, v4}, Lexpo/modules/kotlin/functions/AsyncSuspendFunction;-><init>(Ljava/lang/String;[Lexpo/modules/kotlin/types/AnyType;Lkotlin/jvm/functions/Function3;)V

    check-cast v0, Lexpo/modules/kotlin/functions/AnyFunction;

    invoke-virtual {p0, v0}, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder;->setFunction(Lexpo/modules/kotlin/functions/AnyFunction;)V

    return-void
.end method

.method public final synthetic SuspendBody(Lkotlin/jvm/functions/Function6;)V
    .locals 6
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<R:",
            "Ljava/lang/Object;",
            "P0:",
            "Ljava/lang/Object;",
            "P1:",
            "Ljava/lang/Object;",
            "P2:",
            "Ljava/lang/Object;",
            "P3:",
            "Ljava/lang/Object;",
            "P4:",
            "Ljava/lang/Object;",
            ">(",
            "Lkotlin/jvm/functions/Function6<",
            "-TP0;-TP1;-TP2;-TP3;-TP4;-",
            "Lkotlin/coroutines/Continuation<",
            "-TR;>;+",
            "Ljava/lang/Object;",
            ">;)V"
        }
    .end annotation

    const-string v0, "block"

    invoke-static {p1, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    .line 70
    new-instance v0, Lexpo/modules/kotlin/functions/AsyncSuspendFunction;

    invoke-virtual {p0}, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder;->getName()Ljava/lang/String;

    move-result-object v1

    const/4 v2, 0x1

    new-array v2, v2, [Lexpo/modules/kotlin/types/AnyType;

    const/4 v3, 0x6

    const-string v4, "P0"

    invoke-static {v3, v4}, Lkotlin/jvm/internal/Intrinsics;->reifiedOperationMarker(ILjava/lang/String;)V

    const/4 v3, 0x0

    invoke-static {v3}, Lexpo/modules/kotlin/types/AnyTypeKt;->toAnyType(Lkotlin/reflect/KType;)Lexpo/modules/kotlin/types/AnyType;

    move-result-object v4

    const/4 v5, 0x0

    aput-object v4, v2, v5

    invoke-static {}, Lkotlin/jvm/internal/Intrinsics;->needClassReification()V

    new-instance v4, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder$SuspendBody$6;

    invoke-direct {v4, p1, v3}, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder$SuspendBody$6;-><init>(Lkotlin/jvm/functions/Function6;Lkotlin/coroutines/Continuation;)V

    check-cast v4, Lkotlin/jvm/functions/Function3;

    invoke-direct {v0, v1, v2, v4}, Lexpo/modules/kotlin/functions/AsyncSuspendFunction;-><init>(Ljava/lang/String;[Lexpo/modules/kotlin/types/AnyType;Lkotlin/jvm/functions/Function3;)V

    check-cast v0, Lexpo/modules/kotlin/functions/AnyFunction;

    invoke-virtual {p0, v0}, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder;->setFunction(Lexpo/modules/kotlin/functions/AnyFunction;)V

    return-void
.end method

.method public final synthetic SuspendBody(Lkotlin/jvm/functions/Function7;)V
    .locals 6
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<R:",
            "Ljava/lang/Object;",
            "P0:",
            "Ljava/lang/Object;",
            "P1:",
            "Ljava/lang/Object;",
            "P2:",
            "Ljava/lang/Object;",
            "P3:",
            "Ljava/lang/Object;",
            "P4:",
            "Ljava/lang/Object;",
            "P5:",
            "Ljava/lang/Object;",
            ">(",
            "Lkotlin/jvm/functions/Function7<",
            "-TP0;-TP1;-TP2;-TP3;-TP4;-TP5;-",
            "Lkotlin/coroutines/Continuation<",
            "-TR;>;+",
            "Ljava/lang/Object;",
            ">;)V"
        }
    .end annotation

    const-string v0, "block"

    invoke-static {p1, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    .line 80
    new-instance v0, Lexpo/modules/kotlin/functions/AsyncSuspendFunction;

    invoke-virtual {p0}, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder;->getName()Ljava/lang/String;

    move-result-object v1

    const/4 v2, 0x1

    new-array v2, v2, [Lexpo/modules/kotlin/types/AnyType;

    const/4 v3, 0x6

    const-string v4, "P0"

    invoke-static {v3, v4}, Lkotlin/jvm/internal/Intrinsics;->reifiedOperationMarker(ILjava/lang/String;)V

    const/4 v3, 0x0

    invoke-static {v3}, Lexpo/modules/kotlin/types/AnyTypeKt;->toAnyType(Lkotlin/reflect/KType;)Lexpo/modules/kotlin/types/AnyType;

    move-result-object v4

    const/4 v5, 0x0

    aput-object v4, v2, v5

    invoke-static {}, Lkotlin/jvm/internal/Intrinsics;->needClassReification()V

    new-instance v4, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder$SuspendBody$7;

    invoke-direct {v4, p1, v3}, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder$SuspendBody$7;-><init>(Lkotlin/jvm/functions/Function7;Lkotlin/coroutines/Continuation;)V

    check-cast v4, Lkotlin/jvm/functions/Function3;

    invoke-direct {v0, v1, v2, v4}, Lexpo/modules/kotlin/functions/AsyncSuspendFunction;-><init>(Ljava/lang/String;[Lexpo/modules/kotlin/types/AnyType;Lkotlin/jvm/functions/Function3;)V

    check-cast v0, Lexpo/modules/kotlin/functions/AnyFunction;

    invoke-virtual {p0, v0}, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder;->setFunction(Lexpo/modules/kotlin/functions/AnyFunction;)V

    return-void
.end method

.method public final synthetic SuspendBody(Lkotlin/jvm/functions/Function8;)V
    .locals 6
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<R:",
            "Ljava/lang/Object;",
            "P0:",
            "Ljava/lang/Object;",
            "P1:",
            "Ljava/lang/Object;",
            "P2:",
            "Ljava/lang/Object;",
            "P3:",
            "Ljava/lang/Object;",
            "P4:",
            "Ljava/lang/Object;",
            "P5:",
            "Ljava/lang/Object;",
            "P6:",
            "Ljava/lang/Object;",
            ">(",
            "Lkotlin/jvm/functions/Function8<",
            "-TP0;-TP1;-TP2;-TP3;-TP4;-TP5;-TP6;-",
            "Lkotlin/coroutines/Continuation<",
            "-TR;>;+",
            "Ljava/lang/Object;",
            ">;)V"
        }
    .end annotation

    const-string v0, "block"

    invoke-static {p1, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    .line 90
    new-instance v0, Lexpo/modules/kotlin/functions/AsyncSuspendFunction;

    invoke-virtual {p0}, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder;->getName()Ljava/lang/String;

    move-result-object v1

    const/4 v2, 0x1

    new-array v2, v2, [Lexpo/modules/kotlin/types/AnyType;

    const/4 v3, 0x6

    const-string v4, "P0"

    invoke-static {v3, v4}, Lkotlin/jvm/internal/Intrinsics;->reifiedOperationMarker(ILjava/lang/String;)V

    const/4 v3, 0x0

    invoke-static {v3}, Lexpo/modules/kotlin/types/AnyTypeKt;->toAnyType(Lkotlin/reflect/KType;)Lexpo/modules/kotlin/types/AnyType;

    move-result-object v4

    const/4 v5, 0x0

    aput-object v4, v2, v5

    invoke-static {}, Lkotlin/jvm/internal/Intrinsics;->needClassReification()V

    new-instance v4, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder$SuspendBody$8;

    invoke-direct {v4, p1, v3}, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder$SuspendBody$8;-><init>(Lkotlin/jvm/functions/Function8;Lkotlin/coroutines/Continuation;)V

    check-cast v4, Lkotlin/jvm/functions/Function3;

    invoke-direct {v0, v1, v2, v4}, Lexpo/modules/kotlin/functions/AsyncSuspendFunction;-><init>(Ljava/lang/String;[Lexpo/modules/kotlin/types/AnyType;Lkotlin/jvm/functions/Function3;)V

    check-cast v0, Lexpo/modules/kotlin/functions/AnyFunction;

    invoke-virtual {p0, v0}, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder;->setFunction(Lexpo/modules/kotlin/functions/AnyFunction;)V

    return-void
.end method

.method public final synthetic SuspendBody(Lkotlin/jvm/functions/Function9;)V
    .locals 6
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<R:",
            "Ljava/lang/Object;",
            "P0:",
            "Ljava/lang/Object;",
            "P1:",
            "Ljava/lang/Object;",
            "P2:",
            "Ljava/lang/Object;",
            "P3:",
            "Ljava/lang/Object;",
            "P4:",
            "Ljava/lang/Object;",
            "P5:",
            "Ljava/lang/Object;",
            "P6:",
            "Ljava/lang/Object;",
            "P7:",
            "Ljava/lang/Object;",
            ">(",
            "Lkotlin/jvm/functions/Function9<",
            "-TP0;-TP1;-TP2;-TP3;-TP4;-TP5;-TP6;-TP7;-",
            "Lkotlin/coroutines/Continuation<",
            "-TR;>;+",
            "Ljava/lang/Object;",
            ">;)V"
        }
    .end annotation

    const-string v0, "block"

    invoke-static {p1, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    .line 100
    new-instance v0, Lexpo/modules/kotlin/functions/AsyncSuspendFunction;

    invoke-virtual {p0}, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder;->getName()Ljava/lang/String;

    move-result-object v1

    const/4 v2, 0x1

    new-array v2, v2, [Lexpo/modules/kotlin/types/AnyType;

    const/4 v3, 0x6

    const-string v4, "P0"

    invoke-static {v3, v4}, Lkotlin/jvm/internal/Intrinsics;->reifiedOperationMarker(ILjava/lang/String;)V

    const/4 v3, 0x0

    invoke-static {v3}, Lexpo/modules/kotlin/types/AnyTypeKt;->toAnyType(Lkotlin/reflect/KType;)Lexpo/modules/kotlin/types/AnyType;

    move-result-object v4

    const/4 v5, 0x0

    aput-object v4, v2, v5

    invoke-static {}, Lkotlin/jvm/internal/Intrinsics;->needClassReification()V

    new-instance v4, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder$SuspendBody$9;

    invoke-direct {v4, p1, v3}, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder$SuspendBody$9;-><init>(Lkotlin/jvm/functions/Function9;Lkotlin/coroutines/Continuation;)V

    check-cast v4, Lkotlin/jvm/functions/Function3;

    invoke-direct {v0, v1, v2, v4}, Lexpo/modules/kotlin/functions/AsyncSuspendFunction;-><init>(Ljava/lang/String;[Lexpo/modules/kotlin/types/AnyType;Lkotlin/jvm/functions/Function3;)V

    check-cast v0, Lexpo/modules/kotlin/functions/AnyFunction;

    invoke-virtual {p0, v0}, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder;->setFunction(Lexpo/modules/kotlin/functions/AnyFunction;)V

    return-void
.end method

.method public final build$expo_modules_core_release()Lkotlin/Pair;
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lkotlin/Pair<",
            "Ljava/lang/String;",
            "Lexpo/modules/kotlin/functions/AnyFunction;",
            ">;"
        }
    .end annotation

    .line 104
    iget-object v0, p0, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder;->name:Ljava/lang/String;

    iget-object v1, p0, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder;->function:Lexpo/modules/kotlin/functions/AnyFunction;

    if-eqz v1, :cond_0

    invoke-static {v0, v1}, Lkotlin/TuplesKt;->to(Ljava/lang/Object;Ljava/lang/Object;)Lkotlin/Pair;

    move-result-object v0

    return-object v0

    :cond_0
    new-instance v0, Ljava/lang/IllegalArgumentException;

    const-string v1, "Required value was null."

    invoke-virtual {v1}, Ljava/lang/Object;->toString()Ljava/lang/String;

    move-result-object v1

    invoke-direct {v0, v1}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;)V

    throw v0
.end method

.method public final getFunction()Lexpo/modules/kotlin/functions/AnyFunction;
    .locals 1

    .line 11
    iget-object v0, p0, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder;->function:Lexpo/modules/kotlin/functions/AnyFunction;

    return-object v0
.end method

.method public final getName()Ljava/lang/String;
    .locals 1

    .line 9
    iget-object v0, p0, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder;->name:Ljava/lang/String;

    return-object v0
.end method

.method public final setFunction(Lexpo/modules/kotlin/functions/AnyFunction;)V
    .locals 0

    .line 11
    iput-object p1, p0, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder;->function:Lexpo/modules/kotlin/functions/AnyFunction;

    return-void
.end method

.method public final synthetic suspendBody(Lkotlin/jvm/functions/Function1;)V
    .locals 5
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<R:",
            "Ljava/lang/Object;",
            ">(",
            "Lkotlin/jvm/functions/Function1<",
            "-",
            "Lkotlin/coroutines/Continuation<",
            "-TR;>;+",
            "Ljava/lang/Object;",
            ">;)V"
        }
    .end annotation

    .annotation runtime Lkotlin/Deprecated;
        message = "The \'suspendBody\' component was renamed to \'SuspendBody\'."
        replaceWith = .subannotation Lkotlin/ReplaceWith;
            expression = "SuspendBody(block)"
            imports = {}
        .end subannotation
    .end annotation

    const-string v0, "block"

    invoke-static {p1, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    .line 172
    new-instance v0, Lexpo/modules/kotlin/functions/AsyncSuspendFunction;

    invoke-virtual {p0}, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder;->getName()Ljava/lang/String;

    move-result-object v1

    const/4 v2, 0x0

    new-array v2, v2, [Lexpo/modules/kotlin/types/AnyType;

    new-instance v3, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder$suspendBody$$inlined$SuspendBody$1;

    const/4 v4, 0x0

    invoke-direct {v3, p1, v4}, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder$suspendBody$$inlined$SuspendBody$1;-><init>(Lkotlin/jvm/functions/Function1;Lkotlin/coroutines/Continuation;)V

    check-cast v3, Lkotlin/jvm/functions/Function3;

    invoke-direct {v0, v1, v2, v3}, Lexpo/modules/kotlin/functions/AsyncSuspendFunction;-><init>(Ljava/lang/String;[Lexpo/modules/kotlin/types/AnyType;Lkotlin/jvm/functions/Function3;)V

    check-cast v0, Lexpo/modules/kotlin/functions/AnyFunction;

    invoke-virtual {p0, v0}, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder;->setFunction(Lexpo/modules/kotlin/functions/AnyFunction;)V

    return-void
.end method

.method public final synthetic suspendBody(Lkotlin/jvm/functions/Function2;)V
    .locals 6
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<R:",
            "Ljava/lang/Object;",
            "P0:",
            "Ljava/lang/Object;",
            ">(",
            "Lkotlin/jvm/functions/Function2<",
            "-TP0;-",
            "Lkotlin/coroutines/Continuation<",
            "-TR;>;+",
            "Ljava/lang/Object;",
            ">;)V"
        }
    .end annotation

    .annotation runtime Lkotlin/Deprecated;
        message = "The \'suspendBody\' component was renamed to \'SuspendBody\'."
        replaceWith = .subannotation Lkotlin/ReplaceWith;
            expression = "SuspendBody(block)"
            imports = {}
        .end subannotation
    .end annotation

    const-string v0, "block"

    invoke-static {p1, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    .line 174
    new-instance v0, Lexpo/modules/kotlin/functions/AsyncSuspendFunction;

    invoke-virtual {p0}, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder;->getName()Ljava/lang/String;

    move-result-object v1

    const/4 v2, 0x1

    new-array v2, v2, [Lexpo/modules/kotlin/types/AnyType;

    const/4 v3, 0x6

    const-string v4, "P0"

    invoke-static {v3, v4}, Lkotlin/jvm/internal/Intrinsics;->reifiedOperationMarker(ILjava/lang/String;)V

    const/4 v3, 0x0

    invoke-static {v3}, Lexpo/modules/kotlin/types/AnyTypeKt;->toAnyType(Lkotlin/reflect/KType;)Lexpo/modules/kotlin/types/AnyType;

    move-result-object v4

    const/4 v5, 0x0

    aput-object v4, v2, v5

    invoke-static {}, Lkotlin/jvm/internal/Intrinsics;->needClassReification()V

    new-instance v4, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder$suspendBody$$inlined$SuspendBody$2;

    invoke-direct {v4, p1, v3}, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder$suspendBody$$inlined$SuspendBody$2;-><init>(Lkotlin/jvm/functions/Function2;Lkotlin/coroutines/Continuation;)V

    check-cast v4, Lkotlin/jvm/functions/Function3;

    invoke-direct {v0, v1, v2, v4}, Lexpo/modules/kotlin/functions/AsyncSuspendFunction;-><init>(Ljava/lang/String;[Lexpo/modules/kotlin/types/AnyType;Lkotlin/jvm/functions/Function3;)V

    check-cast v0, Lexpo/modules/kotlin/functions/AnyFunction;

    invoke-virtual {p0, v0}, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder;->setFunction(Lexpo/modules/kotlin/functions/AnyFunction;)V

    return-void
.end method

.method public final synthetic suspendBody(Lkotlin/jvm/functions/Function3;)V
    .locals 6
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<R:",
            "Ljava/lang/Object;",
            "P0:",
            "Ljava/lang/Object;",
            "P1:",
            "Ljava/lang/Object;",
            ">(",
            "Lkotlin/jvm/functions/Function3<",
            "-TP0;-TP1;-",
            "Lkotlin/coroutines/Continuation<",
            "-TR;>;+",
            "Ljava/lang/Object;",
            ">;)V"
        }
    .end annotation

    .annotation runtime Lkotlin/Deprecated;
        message = "The \'suspendBody\' component was renamed to \'SuspendBody\'."
        replaceWith = .subannotation Lkotlin/ReplaceWith;
            expression = "SuspendBody(block)"
            imports = {}
        .end subannotation
    .end annotation

    const-string v0, "block"

    invoke-static {p1, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    .line 176
    new-instance v0, Lexpo/modules/kotlin/functions/AsyncSuspendFunction;

    invoke-virtual {p0}, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder;->getName()Ljava/lang/String;

    move-result-object v1

    const/4 v2, 0x1

    new-array v2, v2, [Lexpo/modules/kotlin/types/AnyType;

    const/4 v3, 0x6

    const-string v4, "P0"

    invoke-static {v3, v4}, Lkotlin/jvm/internal/Intrinsics;->reifiedOperationMarker(ILjava/lang/String;)V

    const/4 v3, 0x0

    invoke-static {v3}, Lexpo/modules/kotlin/types/AnyTypeKt;->toAnyType(Lkotlin/reflect/KType;)Lexpo/modules/kotlin/types/AnyType;

    move-result-object v4

    const/4 v5, 0x0

    aput-object v4, v2, v5

    invoke-static {}, Lkotlin/jvm/internal/Intrinsics;->needClassReification()V

    new-instance v4, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder$suspendBody$$inlined$SuspendBody$3;

    invoke-direct {v4, p1, v3}, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder$suspendBody$$inlined$SuspendBody$3;-><init>(Lkotlin/jvm/functions/Function3;Lkotlin/coroutines/Continuation;)V

    check-cast v4, Lkotlin/jvm/functions/Function3;

    invoke-direct {v0, v1, v2, v4}, Lexpo/modules/kotlin/functions/AsyncSuspendFunction;-><init>(Ljava/lang/String;[Lexpo/modules/kotlin/types/AnyType;Lkotlin/jvm/functions/Function3;)V

    check-cast v0, Lexpo/modules/kotlin/functions/AnyFunction;

    invoke-virtual {p0, v0}, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder;->setFunction(Lexpo/modules/kotlin/functions/AnyFunction;)V

    return-void
.end method

.method public final synthetic suspendBody(Lkotlin/jvm/functions/Function4;)V
    .locals 6
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<R:",
            "Ljava/lang/Object;",
            "P0:",
            "Ljava/lang/Object;",
            "P1:",
            "Ljava/lang/Object;",
            "P2:",
            "Ljava/lang/Object;",
            ">(",
            "Lkotlin/jvm/functions/Function4<",
            "-TP0;-TP1;-TP2;-",
            "Lkotlin/coroutines/Continuation<",
            "-TR;>;+",
            "Ljava/lang/Object;",
            ">;)V"
        }
    .end annotation

    .annotation runtime Lkotlin/Deprecated;
        message = "The \'suspendBody\' component was renamed to \'SuspendBody\'."
        replaceWith = .subannotation Lkotlin/ReplaceWith;
            expression = "SuspendBody(block)"
            imports = {}
        .end subannotation
    .end annotation

    const-string v0, "block"

    invoke-static {p1, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    .line 178
    new-instance v0, Lexpo/modules/kotlin/functions/AsyncSuspendFunction;

    invoke-virtual {p0}, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder;->getName()Ljava/lang/String;

    move-result-object v1

    const/4 v2, 0x1

    new-array v2, v2, [Lexpo/modules/kotlin/types/AnyType;

    const/4 v3, 0x6

    const-string v4, "P0"

    invoke-static {v3, v4}, Lkotlin/jvm/internal/Intrinsics;->reifiedOperationMarker(ILjava/lang/String;)V

    const/4 v3, 0x0

    invoke-static {v3}, Lexpo/modules/kotlin/types/AnyTypeKt;->toAnyType(Lkotlin/reflect/KType;)Lexpo/modules/kotlin/types/AnyType;

    move-result-object v4

    const/4 v5, 0x0

    aput-object v4, v2, v5

    invoke-static {}, Lkotlin/jvm/internal/Intrinsics;->needClassReification()V

    new-instance v4, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder$suspendBody$$inlined$SuspendBody$4;

    invoke-direct {v4, p1, v3}, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder$suspendBody$$inlined$SuspendBody$4;-><init>(Lkotlin/jvm/functions/Function4;Lkotlin/coroutines/Continuation;)V

    check-cast v4, Lkotlin/jvm/functions/Function3;

    invoke-direct {v0, v1, v2, v4}, Lexpo/modules/kotlin/functions/AsyncSuspendFunction;-><init>(Ljava/lang/String;[Lexpo/modules/kotlin/types/AnyType;Lkotlin/jvm/functions/Function3;)V

    check-cast v0, Lexpo/modules/kotlin/functions/AnyFunction;

    invoke-virtual {p0, v0}, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder;->setFunction(Lexpo/modules/kotlin/functions/AnyFunction;)V

    return-void
.end method

.method public final synthetic suspendBody(Lkotlin/jvm/functions/Function5;)V
    .locals 6
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<R:",
            "Ljava/lang/Object;",
            "P0:",
            "Ljava/lang/Object;",
            "P1:",
            "Ljava/lang/Object;",
            "P2:",
            "Ljava/lang/Object;",
            "P3:",
            "Ljava/lang/Object;",
            ">(",
            "Lkotlin/jvm/functions/Function5<",
            "-TP0;-TP1;-TP2;-TP3;-",
            "Lkotlin/coroutines/Continuation<",
            "-TR;>;+",
            "Ljava/lang/Object;",
            ">;)V"
        }
    .end annotation

    .annotation runtime Lkotlin/Deprecated;
        message = "The \'suspendBody\' component was renamed to \'SuspendBody\'."
        replaceWith = .subannotation Lkotlin/ReplaceWith;
            expression = "SuspendBody(block)"
            imports = {}
        .end subannotation
    .end annotation

    const-string v0, "block"

    invoke-static {p1, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    .line 180
    new-instance v0, Lexpo/modules/kotlin/functions/AsyncSuspendFunction;

    invoke-virtual {p0}, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder;->getName()Ljava/lang/String;

    move-result-object v1

    const/4 v2, 0x1

    new-array v2, v2, [Lexpo/modules/kotlin/types/AnyType;

    const/4 v3, 0x6

    const-string v4, "P0"

    invoke-static {v3, v4}, Lkotlin/jvm/internal/Intrinsics;->reifiedOperationMarker(ILjava/lang/String;)V

    const/4 v3, 0x0

    invoke-static {v3}, Lexpo/modules/kotlin/types/AnyTypeKt;->toAnyType(Lkotlin/reflect/KType;)Lexpo/modules/kotlin/types/AnyType;

    move-result-object v4

    const/4 v5, 0x0

    aput-object v4, v2, v5

    invoke-static {}, Lkotlin/jvm/internal/Intrinsics;->needClassReification()V

    new-instance v4, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder$suspendBody$$inlined$SuspendBody$5;

    invoke-direct {v4, p1, v3}, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder$suspendBody$$inlined$SuspendBody$5;-><init>(Lkotlin/jvm/functions/Function5;Lkotlin/coroutines/Continuation;)V

    check-cast v4, Lkotlin/jvm/functions/Function3;

    invoke-direct {v0, v1, v2, v4}, Lexpo/modules/kotlin/functions/AsyncSuspendFunction;-><init>(Ljava/lang/String;[Lexpo/modules/kotlin/types/AnyType;Lkotlin/jvm/functions/Function3;)V

    check-cast v0, Lexpo/modules/kotlin/functions/AnyFunction;

    invoke-virtual {p0, v0}, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder;->setFunction(Lexpo/modules/kotlin/functions/AnyFunction;)V

    return-void
.end method

.method public final synthetic suspendBody(Lkotlin/jvm/functions/Function6;)V
    .locals 6
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<R:",
            "Ljava/lang/Object;",
            "P0:",
            "Ljava/lang/Object;",
            "P1:",
            "Ljava/lang/Object;",
            "P2:",
            "Ljava/lang/Object;",
            "P3:",
            "Ljava/lang/Object;",
            "P4:",
            "Ljava/lang/Object;",
            ">(",
            "Lkotlin/jvm/functions/Function6<",
            "-TP0;-TP1;-TP2;-TP3;-TP4;-",
            "Lkotlin/coroutines/Continuation<",
            "-TR;>;+",
            "Ljava/lang/Object;",
            ">;)V"
        }
    .end annotation

    .annotation runtime Lkotlin/Deprecated;
        message = "The \'suspendBody\' component was renamed to \'SuspendBody\'."
        replaceWith = .subannotation Lkotlin/ReplaceWith;
            expression = "SuspendBody(block)"
            imports = {}
        .end subannotation
    .end annotation

    const-string v0, "block"

    invoke-static {p1, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    .line 182
    new-instance v0, Lexpo/modules/kotlin/functions/AsyncSuspendFunction;

    invoke-virtual {p0}, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder;->getName()Ljava/lang/String;

    move-result-object v1

    const/4 v2, 0x1

    new-array v2, v2, [Lexpo/modules/kotlin/types/AnyType;

    const/4 v3, 0x6

    const-string v4, "P0"

    invoke-static {v3, v4}, Lkotlin/jvm/internal/Intrinsics;->reifiedOperationMarker(ILjava/lang/String;)V

    const/4 v3, 0x0

    invoke-static {v3}, Lexpo/modules/kotlin/types/AnyTypeKt;->toAnyType(Lkotlin/reflect/KType;)Lexpo/modules/kotlin/types/AnyType;

    move-result-object v4

    const/4 v5, 0x0

    aput-object v4, v2, v5

    invoke-static {}, Lkotlin/jvm/internal/Intrinsics;->needClassReification()V

    new-instance v4, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder$suspendBody$$inlined$SuspendBody$6;

    invoke-direct {v4, p1, v3}, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder$suspendBody$$inlined$SuspendBody$6;-><init>(Lkotlin/jvm/functions/Function6;Lkotlin/coroutines/Continuation;)V

    check-cast v4, Lkotlin/jvm/functions/Function3;

    invoke-direct {v0, v1, v2, v4}, Lexpo/modules/kotlin/functions/AsyncSuspendFunction;-><init>(Ljava/lang/String;[Lexpo/modules/kotlin/types/AnyType;Lkotlin/jvm/functions/Function3;)V

    check-cast v0, Lexpo/modules/kotlin/functions/AnyFunction;

    invoke-virtual {p0, v0}, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder;->setFunction(Lexpo/modules/kotlin/functions/AnyFunction;)V

    return-void
.end method

.method public final synthetic suspendBody(Lkotlin/jvm/functions/Function7;)V
    .locals 6
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<R:",
            "Ljava/lang/Object;",
            "P0:",
            "Ljava/lang/Object;",
            "P1:",
            "Ljava/lang/Object;",
            "P2:",
            "Ljava/lang/Object;",
            "P3:",
            "Ljava/lang/Object;",
            "P4:",
            "Ljava/lang/Object;",
            "P5:",
            "Ljava/lang/Object;",
            ">(",
            "Lkotlin/jvm/functions/Function7<",
            "-TP0;-TP1;-TP2;-TP3;-TP4;-TP5;-",
            "Lkotlin/coroutines/Continuation<",
            "-TR;>;+",
            "Ljava/lang/Object;",
            ">;)V"
        }
    .end annotation

    .annotation runtime Lkotlin/Deprecated;
        message = "The \'suspendBody\' component was renamed to \'SuspendBody\'."
        replaceWith = .subannotation Lkotlin/ReplaceWith;
            expression = "SuspendBody(block)"
            imports = {}
        .end subannotation
    .end annotation

    const-string v0, "block"

    invoke-static {p1, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    .line 184
    new-instance v0, Lexpo/modules/kotlin/functions/AsyncSuspendFunction;

    invoke-virtual {p0}, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder;->getName()Ljava/lang/String;

    move-result-object v1

    const/4 v2, 0x1

    new-array v2, v2, [Lexpo/modules/kotlin/types/AnyType;

    const/4 v3, 0x6

    const-string v4, "P0"

    invoke-static {v3, v4}, Lkotlin/jvm/internal/Intrinsics;->reifiedOperationMarker(ILjava/lang/String;)V

    const/4 v3, 0x0

    invoke-static {v3}, Lexpo/modules/kotlin/types/AnyTypeKt;->toAnyType(Lkotlin/reflect/KType;)Lexpo/modules/kotlin/types/AnyType;

    move-result-object v4

    const/4 v5, 0x0

    aput-object v4, v2, v5

    invoke-static {}, Lkotlin/jvm/internal/Intrinsics;->needClassReification()V

    new-instance v4, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder$suspendBody$$inlined$SuspendBody$7;

    invoke-direct {v4, p1, v3}, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder$suspendBody$$inlined$SuspendBody$7;-><init>(Lkotlin/jvm/functions/Function7;Lkotlin/coroutines/Continuation;)V

    check-cast v4, Lkotlin/jvm/functions/Function3;

    invoke-direct {v0, v1, v2, v4}, Lexpo/modules/kotlin/functions/AsyncSuspendFunction;-><init>(Ljava/lang/String;[Lexpo/modules/kotlin/types/AnyType;Lkotlin/jvm/functions/Function3;)V

    check-cast v0, Lexpo/modules/kotlin/functions/AnyFunction;

    invoke-virtual {p0, v0}, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder;->setFunction(Lexpo/modules/kotlin/functions/AnyFunction;)V

    return-void
.end method

.method public final synthetic suspendBody(Lkotlin/jvm/functions/Function8;)V
    .locals 6
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<R:",
            "Ljava/lang/Object;",
            "P0:",
            "Ljava/lang/Object;",
            "P1:",
            "Ljava/lang/Object;",
            "P2:",
            "Ljava/lang/Object;",
            "P3:",
            "Ljava/lang/Object;",
            "P4:",
            "Ljava/lang/Object;",
            "P5:",
            "Ljava/lang/Object;",
            "P6:",
            "Ljava/lang/Object;",
            ">(",
            "Lkotlin/jvm/functions/Function8<",
            "-TP0;-TP1;-TP2;-TP3;-TP4;-TP5;-TP6;-",
            "Lkotlin/coroutines/Continuation<",
            "-TR;>;+",
            "Ljava/lang/Object;",
            ">;)V"
        }
    .end annotation

    .annotation runtime Lkotlin/Deprecated;
        message = "The \'suspendBody\' component was renamed to \'SuspendBody\'."
        replaceWith = .subannotation Lkotlin/ReplaceWith;
            expression = "SuspendBody(block)"
            imports = {}
        .end subannotation
    .end annotation

    const-string v0, "block"

    invoke-static {p1, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    .line 186
    new-instance v0, Lexpo/modules/kotlin/functions/AsyncSuspendFunction;

    invoke-virtual {p0}, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder;->getName()Ljava/lang/String;

    move-result-object v1

    const/4 v2, 0x1

    new-array v2, v2, [Lexpo/modules/kotlin/types/AnyType;

    const/4 v3, 0x6

    const-string v4, "P0"

    invoke-static {v3, v4}, Lkotlin/jvm/internal/Intrinsics;->reifiedOperationMarker(ILjava/lang/String;)V

    const/4 v3, 0x0

    invoke-static {v3}, Lexpo/modules/kotlin/types/AnyTypeKt;->toAnyType(Lkotlin/reflect/KType;)Lexpo/modules/kotlin/types/AnyType;

    move-result-object v4

    const/4 v5, 0x0

    aput-object v4, v2, v5

    invoke-static {}, Lkotlin/jvm/internal/Intrinsics;->needClassReification()V

    new-instance v4, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder$suspendBody$$inlined$SuspendBody$8;

    invoke-direct {v4, p1, v3}, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder$suspendBody$$inlined$SuspendBody$8;-><init>(Lkotlin/jvm/functions/Function8;Lkotlin/coroutines/Continuation;)V

    check-cast v4, Lkotlin/jvm/functions/Function3;

    invoke-direct {v0, v1, v2, v4}, Lexpo/modules/kotlin/functions/AsyncSuspendFunction;-><init>(Ljava/lang/String;[Lexpo/modules/kotlin/types/AnyType;Lkotlin/jvm/functions/Function3;)V

    check-cast v0, Lexpo/modules/kotlin/functions/AnyFunction;

    invoke-virtual {p0, v0}, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder;->setFunction(Lexpo/modules/kotlin/functions/AnyFunction;)V

    return-void
.end method

.method public final synthetic suspendBody(Lkotlin/jvm/functions/Function9;)V
    .locals 6
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<R:",
            "Ljava/lang/Object;",
            "P0:",
            "Ljava/lang/Object;",
            "P1:",
            "Ljava/lang/Object;",
            "P2:",
            "Ljava/lang/Object;",
            "P3:",
            "Ljava/lang/Object;",
            "P4:",
            "Ljava/lang/Object;",
            "P5:",
            "Ljava/lang/Object;",
            "P6:",
            "Ljava/lang/Object;",
            "P7:",
            "Ljava/lang/Object;",
            ">(",
            "Lkotlin/jvm/functions/Function9<",
            "-TP0;-TP1;-TP2;-TP3;-TP4;-TP5;-TP6;-TP7;-",
            "Lkotlin/coroutines/Continuation<",
            "-TR;>;+",
            "Ljava/lang/Object;",
            ">;)V"
        }
    .end annotation

    .annotation runtime Lkotlin/Deprecated;
        message = "The \'suspendBody\' component was renamed to \'SuspendBody\'."
        replaceWith = .subannotation Lkotlin/ReplaceWith;
            expression = "SuspendBody(block)"
            imports = {}
        .end subannotation
    .end annotation

    const-string v0, "block"

    invoke-static {p1, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    .line 188
    new-instance v0, Lexpo/modules/kotlin/functions/AsyncSuspendFunction;

    invoke-virtual {p0}, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder;->getName()Ljava/lang/String;

    move-result-object v1

    const/4 v2, 0x1

    new-array v2, v2, [Lexpo/modules/kotlin/types/AnyType;

    const/4 v3, 0x6

    const-string v4, "P0"

    invoke-static {v3, v4}, Lkotlin/jvm/internal/Intrinsics;->reifiedOperationMarker(ILjava/lang/String;)V

    const/4 v3, 0x0

    invoke-static {v3}, Lexpo/modules/kotlin/types/AnyTypeKt;->toAnyType(Lkotlin/reflect/KType;)Lexpo/modules/kotlin/types/AnyType;

    move-result-object v4

    const/4 v5, 0x0

    aput-object v4, v2, v5

    invoke-static {}, Lkotlin/jvm/internal/Intrinsics;->needClassReification()V

    new-instance v4, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder$suspendBody$$inlined$SuspendBody$9;

    invoke-direct {v4, p1, v3}, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder$suspendBody$$inlined$SuspendBody$9;-><init>(Lkotlin/jvm/functions/Function9;Lkotlin/coroutines/Continuation;)V

    check-cast v4, Lkotlin/jvm/functions/Function3;

    invoke-direct {v0, v1, v2, v4}, Lexpo/modules/kotlin/functions/AsyncSuspendFunction;-><init>(Ljava/lang/String;[Lexpo/modules/kotlin/types/AnyType;Lkotlin/jvm/functions/Function3;)V

    check-cast v0, Lexpo/modules/kotlin/functions/AnyFunction;

    invoke-virtual {p0, v0}, Lexpo/modules/kotlin/functions/AsyncFunctionBuilder;->setFunction(Lexpo/modules/kotlin/functions/AnyFunction;)V

    return-void
.end method
