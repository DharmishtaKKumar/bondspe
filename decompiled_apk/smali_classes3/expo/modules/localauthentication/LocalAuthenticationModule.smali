.class public final Lexpo/modules/localauthentication/LocalAuthenticationModule;
.super Lexpo/modules/core/ExportedModule;
.source "LocalAuthenticationModule.kt"

# interfaces
.implements Lexpo/modules/core/interfaces/ActivityEventListener;


# annotations
.annotation system Ldalvik/annotation/SourceDebugExtension;
    value = "SMAP\nLocalAuthenticationModule.kt\nKotlin\n*S Kotlin\n*F\n+ 1 LocalAuthenticationModule.kt\nexpo/modules/localauthentication/LocalAuthenticationModule\n+ 2 ModuleRegistryDelegate.kt\nexpo/modules/core/ModuleRegistryDelegate\n*L\n1#1,291:1\n41#1:292\n41#1:295\n11#2:293\n11#2:294\n11#2:296\n*S KotlinDebug\n*F\n+ 1 LocalAuthenticationModule.kt\nexpo/modules/localauthentication/LocalAuthenticationModule\n*L\n39#1:292\n287#1:295\n39#1:293\n41#1:294\n287#1:296\n*E\n"
.end annotation

.annotation runtime Lkotlin/Metadata;
    d1 = {
        "\u0000\u0094\u0001\n\u0002\u0018\u0002\n\u0002\u0018\u0002\n\u0002\u0018\u0002\n\u0000\n\u0002\u0018\u0002\n\u0002\u0008\u0002\n\u0002\u0010\u0008\n\u0002\u0008\u0006\n\u0002\u0018\u0002\n\u0000\n\u0002\u0018\u0002\n\u0000\n\u0002\u0018\u0002\n\u0000\n\u0002\u0018\u0002\n\u0002\u0008\u0003\n\u0002\u0010\u000b\n\u0002\u0008\u0003\n\u0002\u0018\u0002\n\u0002\u0008\u0003\n\u0002\u0018\u0002\n\u0000\n\u0002\u0018\u0002\n\u0002\u0008\u0002\n\u0002\u0018\u0002\n\u0000\n\u0002\u0018\u0002\n\u0002\u0008\u0005\n\u0002\u0010\u0002\n\u0000\n\u0002\u0010$\n\u0002\u0010\u000e\n\u0002\u0010\u0000\n\u0002\u0008\u0008\n\u0002\u0018\u0002\n\u0002\u0008\u0006\n\u0002\u0018\u0002\n\u0000\n\u0002\u0018\u0002\n\u0002\u0008\u0005\n\u0002\u0018\u0002\u0018\u00002\u00020\u00012\u00020\u0002B\r\u0012\u0006\u0010\u0003\u001a\u00020\u0004\u00a2\u0006\u0002\u0010\u0005J(\u0010,\u001a\u00020-2\u0016\u0010.\u001a\u0012\u0012\u0006\u0012\u0004\u0018\u000100\u0012\u0006\u0012\u0004\u0018\u0001010/2\u0006\u0010$\u001a\u00020%H\u0007J\u0010\u00102\u001a\u00020-2\u0006\u0010$\u001a\u00020%H\u0007J\u0010\u00103\u001a\u0002002\u0006\u00104\u001a\u00020\u0007H\u0002J\u0010\u00105\u001a\u00020-2\u0006\u0010$\u001a\u00020%H\u0007J\u0008\u00106\u001a\u000200H\u0016J\u0010\u00107\u001a\u00020-2\u0006\u0010$\u001a\u00020%H\u0007J\u0010\u00108\u001a\u00020-2\u0006\u0010$\u001a\u00020%H\u0007J\u001f\u00109\u001a\u0010\u0012\u000c\u0012\n #*\u0004\u0018\u0001H;H;0:\"\u0006\u0008\u0000\u0010;\u0018\u0001H\u0082\u0008J*\u0010<\u001a\u00020-2\u0006\u0010=\u001a\u00020\u00142\u0006\u0010>\u001a\u00020\u00072\u0006\u0010?\u001a\u00020\u00072\u0008\u0010@\u001a\u0004\u0018\u00010AH\u0016J\u0010\u0010B\u001a\u00020-2\u0006\u00109\u001a\u00020CH\u0016J\u0010\u0010D\u001a\u00020-2\u0006\u0010E\u001a\u00020AH\u0016J\u0010\u0010F\u001a\u00020-2\u0006\u0010$\u001a\u00020%H\u0007R\u000e\u0010\u0006\u001a\u00020\u0007X\u0082D\u00a2\u0006\u0002\n\u0000R\u000e\u0010\u0008\u001a\u00020\u0007X\u0082D\u00a2\u0006\u0002\n\u0000R\u000e\u0010\t\u001a\u00020\u0007X\u0082D\u00a2\u0006\u0002\n\u0000R\u000e\u0010\n\u001a\u00020\u0007X\u0082D\u00a2\u0006\u0002\n\u0000R\u000e\u0010\u000b\u001a\u00020\u0007X\u0082D\u00a2\u0006\u0002\n\u0000R\u000e\u0010\u000c\u001a\u00020\u0007X\u0082D\u00a2\u0006\u0002\n\u0000R\u000e\u0010\r\u001a\u00020\u000eX\u0082\u0004\u00a2\u0006\u0002\n\u0000R\u000e\u0010\u000f\u001a\u00020\u0010X\u0082\u0004\u00a2\u0006\u0002\n\u0000R\u0010\u0010\u0011\u001a\u0004\u0018\u00010\u0012X\u0082\u000e\u00a2\u0006\u0002\n\u0000R\u0016\u0010\u0013\u001a\u0004\u0018\u00010\u00148BX\u0082\u0004\u00a2\u0006\u0006\u001a\u0004\u0008\u0015\u0010\u0016R\u000e\u0010\u0017\u001a\u00020\u0018X\u0082\u000e\u00a2\u0006\u0002\n\u0000R\u0014\u0010\u0019\u001a\u00020\u00188BX\u0082\u0004\u00a2\u0006\u0006\u001a\u0004\u0008\u0019\u0010\u001aR\u0014\u0010\u001b\u001a\u00020\u001c8BX\u0082\u0004\u00a2\u0006\u0006\u001a\u0004\u0008\u001d\u0010\u001eR\u000e\u0010\u001f\u001a\u00020 X\u0082\u0004\u00a2\u0006\u0002\n\u0000R\u0016\u0010!\u001a\n #*\u0004\u0018\u00010\"0\"X\u0082\u0004\u00a2\u0006\u0002\n\u0000R\u0010\u0010$\u001a\u0004\u0018\u00010%X\u0082\u000e\u00a2\u0006\u0002\n\u0000R\u001b\u0010&\u001a\u00020\'8BX\u0082\u0084\u0002\u00a2\u0006\u000c\n\u0004\u0008*\u0010+\u001a\u0004\u0008(\u0010)\u00a8\u0006G\u00b2\u0006\n\u0010H\u001a\u00020IX\u008a\u0084\u0002"
    }
    d2 = {
        "Lexpo/modules/localauthentication/LocalAuthenticationModule;",
        "Lexpo/modules/core/ExportedModule;",
        "Lexpo/modules/core/interfaces/ActivityEventListener;",
        "context",
        "Landroid/content/Context;",
        "(Landroid/content/Context;)V",
        "AUTHENTICATION_TYPE_FACIAL_RECOGNITION",
        "",
        "AUTHENTICATION_TYPE_FINGERPRINT",
        "AUTHENTICATION_TYPE_IRIS",
        "SECURITY_LEVEL_BIOMETRIC",
        "SECURITY_LEVEL_NONE",
        "SECURITY_LEVEL_SECRET",
        "authenticationCallback",
        "Landroidx/biometric/BiometricPrompt$AuthenticationCallback;",
        "biometricManager",
        "Landroidx/biometric/BiometricManager;",
        "biometricPrompt",
        "Landroidx/biometric/BiometricPrompt;",
        "currentActivity",
        "Landroid/app/Activity;",
        "getCurrentActivity",
        "()Landroid/app/Activity;",
        "isAuthenticating",
        "",
        "isDeviceSecure",
        "()Z",
        "keyguardManager",
        "Landroid/app/KeyguardManager;",
        "getKeyguardManager",
        "()Landroid/app/KeyguardManager;",
        "moduleRegistryDelegate",
        "Lexpo/modules/core/ModuleRegistryDelegate;",
        "packageManager",
        "Landroid/content/pm/PackageManager;",
        "kotlin.jvm.PlatformType",
        "promise",
        "Lexpo/modules/core/Promise;",
        "uIManager",
        "Lexpo/modules/core/interfaces/services/UIManager;",
        "getUIManager",
        "()Lexpo/modules/core/interfaces/services/UIManager;",
        "uIManager$delegate",
        "Lkotlin/Lazy;",
        "authenticateAsync",
        "",
        "options",
        "",
        "",
        "",
        "cancelAuthenticate",
        "convertErrorCode",
        "code",
        "getEnrolledLevelAsync",
        "getName",
        "hasHardwareAsync",
        "isEnrolledAsync",
        "moduleRegistry",
        "Lkotlin/Lazy;",
        "T",
        "onActivityResult",
        "activity",
        "requestCode",
        "resultCode",
        "data",
        "Landroid/content/Intent;",
        "onCreate",
        "Lexpo/modules/core/ModuleRegistry;",
        "onNewIntent",
        "intent",
        "supportedAuthenticationTypesAsync",
        "expo-local-authentication_release",
        "activityProvider",
        "Lexpo/modules/core/interfaces/ActivityProvider;"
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
.field private final AUTHENTICATION_TYPE_FACIAL_RECOGNITION:I

.field private final AUTHENTICATION_TYPE_FINGERPRINT:I

.field private final AUTHENTICATION_TYPE_IRIS:I

.field private final SECURITY_LEVEL_BIOMETRIC:I

.field private final SECURITY_LEVEL_NONE:I

.field private final SECURITY_LEVEL_SECRET:I

.field private final authenticationCallback:Landroidx/biometric/BiometricPrompt$AuthenticationCallback;

.field private final biometricManager:Landroidx/biometric/BiometricManager;

.field private biometricPrompt:Landroidx/biometric/BiometricPrompt;

.field private isAuthenticating:Z

.field private final moduleRegistryDelegate:Lexpo/modules/core/ModuleRegistryDelegate;

.field private final packageManager:Landroid/content/pm/PackageManager;

.field private promise:Lexpo/modules/core/Promise;

.field private final uIManager$delegate:Lkotlin/Lazy;


# direct methods
.method public static synthetic $r8$lambda$rr6WG_uk4mt7Pngq7OIGDg7RVgI(Lexpo/modules/localauthentication/LocalAuthenticationModule;Lexpo/modules/core/Promise;)V
    .locals 0

    invoke-static {p0, p1}, Lexpo/modules/localauthentication/LocalAuthenticationModule;->cancelAuthenticate$lambda-6(Lexpo/modules/localauthentication/LocalAuthenticationModule;Lexpo/modules/core/Promise;)V

    return-void
.end method

.method public static synthetic $r8$lambda$vBpatXGKGHUzBZYvokfyyrwDuHA(Lexpo/modules/localauthentication/LocalAuthenticationModule;Lexpo/modules/core/Promise;Ljava/util/Map;Landroidx/fragment/app/FragmentActivity;)V
    .locals 0

    invoke-static {p0, p1, p2, p3}, Lexpo/modules/localauthentication/LocalAuthenticationModule;->authenticateAsync$lambda-5(Lexpo/modules/localauthentication/LocalAuthenticationModule;Lexpo/modules/core/Promise;Ljava/util/Map;Landroidx/fragment/app/FragmentActivity;)V

    return-void
.end method

.method public constructor <init>(Landroid/content/Context;)V
    .locals 3

    const-string v0, "context"

    invoke-static {p1, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    .line 26
    invoke-direct {p0, p1}, Lexpo/modules/core/ExportedModule;-><init>(Landroid/content/Context;)V

    const/4 v0, 0x1

    .line 27
    iput v0, p0, Lexpo/modules/localauthentication/LocalAuthenticationModule;->AUTHENTICATION_TYPE_FINGERPRINT:I

    const/4 v1, 0x2

    .line 28
    iput v1, p0, Lexpo/modules/localauthentication/LocalAuthenticationModule;->AUTHENTICATION_TYPE_FACIAL_RECOGNITION:I

    const/4 v2, 0x3

    .line 29
    iput v2, p0, Lexpo/modules/localauthentication/LocalAuthenticationModule;->AUTHENTICATION_TYPE_IRIS:I

    .line 31
    iput v0, p0, Lexpo/modules/localauthentication/LocalAuthenticationModule;->SECURITY_LEVEL_SECRET:I

    .line 32
    iput v1, p0, Lexpo/modules/localauthentication/LocalAuthenticationModule;->SECURITY_LEVEL_BIOMETRIC:I

    .line 33
    invoke-static {p1}, Landroidx/biometric/BiometricManager;->from(Landroid/content/Context;)Landroidx/biometric/BiometricManager;

    move-result-object v0

    const-string v1, "from(context)"

    invoke-static {v0, v1}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullExpressionValue(Ljava/lang/Object;Ljava/lang/String;)V

    iput-object v0, p0, Lexpo/modules/localauthentication/LocalAuthenticationModule;->biometricManager:Landroidx/biometric/BiometricManager;

    .line 34
    invoke-virtual {p1}, Landroid/content/Context;->getPackageManager()Landroid/content/pm/PackageManager;

    move-result-object p1

    iput-object p1, p0, Lexpo/modules/localauthentication/LocalAuthenticationModule;->packageManager:Landroid/content/pm/PackageManager;

    .line 38
    new-instance p1, Lexpo/modules/core/ModuleRegistryDelegate;

    invoke-direct {p1}, Lexpo/modules/core/ModuleRegistryDelegate;-><init>()V

    iput-object p1, p0, Lexpo/modules/localauthentication/LocalAuthenticationModule;->moduleRegistryDelegate:Lexpo/modules/core/ModuleRegistryDelegate;

    .line 293
    new-instance v0, Lexpo/modules/localauthentication/LocalAuthenticationModule$special$$inlined$moduleRegistry$1;

    invoke-direct {v0, p1}, Lexpo/modules/localauthentication/LocalAuthenticationModule$special$$inlined$moduleRegistry$1;-><init>(Lexpo/modules/core/ModuleRegistryDelegate;)V

    check-cast v0, Lkotlin/jvm/functions/Function0;

    invoke-static {v0}, Lkotlin/LazyKt;->lazy(Lkotlin/jvm/functions/Function0;)Lkotlin/Lazy;

    move-result-object p1

    .line 39
    iput-object p1, p0, Lexpo/modules/localauthentication/LocalAuthenticationModule;->uIManager$delegate:Lkotlin/Lazy;

    .line 55
    new-instance p1, Lexpo/modules/localauthentication/LocalAuthenticationModule$authenticationCallback$1;

    invoke-direct {p1, p0}, Lexpo/modules/localauthentication/LocalAuthenticationModule$authenticationCallback$1;-><init>(Lexpo/modules/localauthentication/LocalAuthenticationModule;)V

    check-cast p1, Landroidx/biometric/BiometricPrompt$AuthenticationCallback;

    iput-object p1, p0, Lexpo/modules/localauthentication/LocalAuthenticationModule;->authenticationCallback:Landroidx/biometric/BiometricPrompt$AuthenticationCallback;

    return-void
.end method

.method private static final _get_currentActivity_$lambda-7(Lkotlin/Lazy;)Lexpo/modules/core/interfaces/ActivityProvider;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lkotlin/Lazy<",
            "+",
            "Lexpo/modules/core/interfaces/ActivityProvider;",
            ">;)",
            "Lexpo/modules/core/interfaces/ActivityProvider;"
        }
    .end annotation

    .line 287
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    move-result-object p0

    const-string v0, "_get_currentActivity_$lambda-7(...)"

    invoke-static {p0, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullExpressionValue(Ljava/lang/Object;Ljava/lang/String;)V

    check-cast p0, Lexpo/modules/core/interfaces/ActivityProvider;

    return-object p0
.end method

.method public static final synthetic access$convertErrorCode(Lexpo/modules/localauthentication/LocalAuthenticationModule;I)Ljava/lang/String;
    .locals 0

    .line 26
    invoke-direct {p0, p1}, Lexpo/modules/localauthentication/LocalAuthenticationModule;->convertErrorCode(I)Ljava/lang/String;

    move-result-object p0

    return-object p0
.end method

.method public static final synthetic access$getPromise$p(Lexpo/modules/localauthentication/LocalAuthenticationModule;)Lexpo/modules/core/Promise;
    .locals 0

    .line 26
    iget-object p0, p0, Lexpo/modules/localauthentication/LocalAuthenticationModule;->promise:Lexpo/modules/core/Promise;

    return-object p0
.end method

.method public static final synthetic access$setAuthenticating$p(Lexpo/modules/localauthentication/LocalAuthenticationModule;Z)V
    .locals 0

    .line 26
    iput-boolean p1, p0, Lexpo/modules/localauthentication/LocalAuthenticationModule;->isAuthenticating:Z

    return-void
.end method

.method public static final synthetic access$setBiometricPrompt$p(Lexpo/modules/localauthentication/LocalAuthenticationModule;Landroidx/biometric/BiometricPrompt;)V
    .locals 0

    .line 26
    iput-object p1, p0, Lexpo/modules/localauthentication/LocalAuthenticationModule;->biometricPrompt:Landroidx/biometric/BiometricPrompt;

    return-void
.end method

.method public static final synthetic access$setPromise$p(Lexpo/modules/localauthentication/LocalAuthenticationModule;Lexpo/modules/core/Promise;)V
    .locals 0

    .line 26
    iput-object p1, p0, Lexpo/modules/localauthentication/LocalAuthenticationModule;->promise:Lexpo/modules/core/Promise;

    return-void
.end method

.method private static final authenticateAsync$lambda-5(Lexpo/modules/localauthentication/LocalAuthenticationModule;Lexpo/modules/core/Promise;Ljava/util/Map;Landroidx/fragment/app/FragmentActivity;)V
    .locals 7

    const-string v0, "this$0"

    invoke-static {p0, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    const-string v0, "$promise"

    invoke-static {p1, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    const-string v0, "$options"

    invoke-static {p2, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    .line 184
    iget-boolean v0, p0, Lexpo/modules/localauthentication/LocalAuthenticationModule;->isAuthenticating:Z

    const/4 v1, 0x0

    if-eqz v0, :cond_1

    .line 185
    iget-object p2, p0, Lexpo/modules/localauthentication/LocalAuthenticationModule;->promise:Lexpo/modules/core/Promise;

    if-nez p2, :cond_0

    goto :goto_0

    .line 186
    :cond_0
    new-instance p3, Landroid/os/Bundle;

    invoke-direct {p3}, Landroid/os/Bundle;-><init>()V

    const-string v0, "success"

    .line 187
    invoke-virtual {p3, v0, v1}, Landroid/os/Bundle;->putBoolean(Ljava/lang/String;Z)V

    const-string v0, "error"

    const-string v1, "app_cancel"

    .line 188
    invoke-virtual {p3, v0, v1}, Landroid/os/Bundle;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 185
    invoke-interface {p2, p3}, Lexpo/modules/core/Promise;->resolve(Ljava/lang/Object;)V

    .line 191
    :goto_0
    iput-object p1, p0, Lexpo/modules/localauthentication/LocalAuthenticationModule;->promise:Lexpo/modules/core/Promise;

    return-void

    :cond_1
    const-string v0, "promptMessage"

    .line 194
    invoke-interface {p2, v0}, Ljava/util/Map;->containsKey(Ljava/lang/Object;)Z

    move-result v2

    const-string v3, ""

    if-eqz v2, :cond_2

    .line 195
    invoke-interface {p2, v0}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object v0

    check-cast v0, Ljava/lang/String;

    goto :goto_1

    :cond_2
    move-object v0, v3

    :goto_1
    const-string v2, "cancelLabel"

    .line 199
    invoke-interface {p2, v2}, Ljava/util/Map;->containsKey(Ljava/lang/Object;)Z

    move-result v4

    if-eqz v4, :cond_3

    .line 200
    invoke-interface {p2, v2}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object v2

    move-object v3, v2

    check-cast v3, Ljava/lang/String;

    :cond_3
    const-string v2, "disableDeviceFallback"

    .line 204
    invoke-interface {p2, v2}, Ljava/util/Map;->containsKey(Ljava/lang/Object;)Z

    move-result v4

    if-eqz v4, :cond_4

    .line 205
    invoke-interface {p2, v2}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object v1

    check-cast v1, Ljava/lang/Boolean;

    goto :goto_2

    .line 207
    :cond_4
    invoke-static {v1}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    move-result-object v1

    :goto_2
    const-string v2, "requireConfirmation"

    .line 209
    invoke-interface {p2, v2}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object p2

    instance-of v2, p2, Ljava/lang/Boolean;

    if-eqz v2, :cond_5

    check-cast p2, Ljava/lang/Boolean;

    goto :goto_3

    :cond_5
    const/4 p2, 0x0

    :goto_3
    const/4 v2, 0x1

    if-nez p2, :cond_6

    move p2, v2

    goto :goto_4

    :cond_6
    invoke-virtual {p2}, Ljava/lang/Boolean;->booleanValue()Z

    move-result p2

    .line 210
    :goto_4
    iput-boolean v2, p0, Lexpo/modules/localauthentication/LocalAuthenticationModule;->isAuthenticating:Z

    .line 211
    iput-object p1, p0, Lexpo/modules/localauthentication/LocalAuthenticationModule;->promise:Lexpo/modules/core/Promise;

    .line 212
    invoke-static {}, Ljava/util/concurrent/Executors;->newSingleThreadExecutor()Ljava/util/concurrent/ExecutorService;

    move-result-object v4

    const-string v5, "newSingleThreadExecutor()"

    invoke-static {v4, v5}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullExpressionValue(Ljava/lang/Object;Ljava/lang/String;)V

    check-cast v4, Ljava/util/concurrent/Executor;

    .line 213
    new-instance v5, Landroidx/biometric/BiometricPrompt;

    iget-object v6, p0, Lexpo/modules/localauthentication/LocalAuthenticationModule;->authenticationCallback:Landroidx/biometric/BiometricPrompt$AuthenticationCallback;

    invoke-direct {v5, p3, v4, v6}, Landroidx/biometric/BiometricPrompt;-><init>(Landroidx/fragment/app/FragmentActivity;Ljava/util/concurrent/Executor;Landroidx/biometric/BiometricPrompt$AuthenticationCallback;)V

    iput-object v5, p0, Lexpo/modules/localauthentication/LocalAuthenticationModule;->biometricPrompt:Landroidx/biometric/BiometricPrompt;

    .line 214
    new-instance p3, Landroidx/biometric/BiometricPrompt$PromptInfo$Builder;

    invoke-direct {p3}, Landroidx/biometric/BiometricPrompt$PromptInfo$Builder;-><init>()V

    if-nez v0, :cond_7

    goto :goto_5

    .line 216
    :cond_7
    check-cast v0, Ljava/lang/CharSequence;

    invoke-virtual {p3, v0}, Landroidx/biometric/BiometricPrompt$PromptInfo$Builder;->setTitle(Ljava/lang/CharSequence;)Landroidx/biometric/BiometricPrompt$PromptInfo$Builder;

    .line 218
    :goto_5
    invoke-static {v2}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    move-result-object v0

    invoke-static {v1, v0}, Lkotlin/jvm/internal/Intrinsics;->areEqual(Ljava/lang/Object;Ljava/lang/Object;)Z

    move-result v0

    if-eqz v0, :cond_9

    if-nez v3, :cond_8

    goto :goto_6

    .line 220
    :cond_8
    check-cast v3, Ljava/lang/CharSequence;

    invoke-virtual {p3, v3}, Landroidx/biometric/BiometricPrompt$PromptInfo$Builder;->setNegativeButtonText(Ljava/lang/CharSequence;)Landroidx/biometric/BiometricPrompt$PromptInfo$Builder;

    goto :goto_6

    :cond_9
    const v0, 0x80ff

    .line 223
    invoke-virtual {p3, v0}, Landroidx/biometric/BiometricPrompt$PromptInfo$Builder;->setAllowedAuthenticators(I)Landroidx/biometric/BiometricPrompt$PromptInfo$Builder;

    .line 228
    :goto_6
    invoke-virtual {p3, p2}, Landroidx/biometric/BiometricPrompt$PromptInfo$Builder;->setConfirmationRequired(Z)Landroidx/biometric/BiometricPrompt$PromptInfo$Builder;

    .line 229
    invoke-virtual {p3}, Landroidx/biometric/BiometricPrompt$PromptInfo$Builder;->build()Landroidx/biometric/BiometricPrompt$PromptInfo;

    move-result-object p2

    const-string p3, "promptInfoBuilder.build()"

    invoke-static {p2, p3}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullExpressionValue(Ljava/lang/Object;Ljava/lang/String;)V

    .line 231
    :try_start_0
    iget-object p0, p0, Lexpo/modules/localauthentication/LocalAuthenticationModule;->biometricPrompt:Landroidx/biometric/BiometricPrompt;

    invoke-static {p0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNull(Ljava/lang/Object;)V

    invoke-virtual {p0, p2}, Landroidx/biometric/BiometricPrompt;->authenticate(Landroidx/biometric/BiometricPrompt$PromptInfo;)V
    :try_end_0
    .catch Ljava/lang/NullPointerException; {:try_start_0 .. :try_end_0} :catch_0

    goto :goto_7

    :catch_0
    const-string p0, "E_INTERNAL_ERRROR"

    const-string p2, "Canceled authentication due to an internal error"

    .line 233
    invoke-interface {p1, p0, p2}, Lexpo/modules/core/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    :goto_7
    return-void
.end method

.method private static final cancelAuthenticate$lambda-6(Lexpo/modules/localauthentication/LocalAuthenticationModule;Lexpo/modules/core/Promise;)V
    .locals 1

    const-string v0, "this$0"

    invoke-static {p0, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    const-string v0, "$promise"

    invoke-static {p1, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    .line 242
    iget-object v0, p0, Lexpo/modules/localauthentication/LocalAuthenticationModule;->biometricPrompt:Landroidx/biometric/BiometricPrompt;

    if-nez v0, :cond_0

    goto :goto_0

    :cond_0
    invoke-virtual {v0}, Landroidx/biometric/BiometricPrompt;->cancelAuthentication()V

    :goto_0
    const/4 v0, 0x0

    .line 243
    iput-boolean v0, p0, Lexpo/modules/localauthentication/LocalAuthenticationModule;->isAuthenticating:Z

    const/4 p0, 0x0

    .line 244
    invoke-interface {p1, p0}, Lexpo/modules/core/Promise;->resolve(Ljava/lang/Object;)V

    return-void
.end method

.method private final convertErrorCode(I)Ljava/lang/String;
    .locals 0

    packed-switch p1, :pswitch_data_0

    :pswitch_0
    const-string p1, "unknown"

    goto :goto_0

    :pswitch_1
    const-string p1, "lockout"

    goto :goto_0

    :pswitch_2
    const-string p1, "user_cancel"

    goto :goto_0

    :pswitch_3
    const-string p1, "no_space"

    goto :goto_0

    :pswitch_4
    const-string p1, "timeout"

    goto :goto_0

    :pswitch_5
    const-string p1, "unable_to_process"

    goto :goto_0

    :pswitch_6
    const-string p1, "not_available"

    :goto_0
    return-object p1

    :pswitch_data_0
    .packed-switch 0x1
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_0
        :pswitch_1
        :pswitch_0
        :pswitch_1
        :pswitch_2
        :pswitch_6
        :pswitch_6
        :pswitch_2
        :pswitch_6
    .end packed-switch
.end method

.method private final getCurrentActivity()Landroid/app/Activity;
    .locals 2

    .line 295
    iget-object v0, p0, Lexpo/modules/localauthentication/LocalAuthenticationModule;->moduleRegistryDelegate:Lexpo/modules/core/ModuleRegistryDelegate;

    .line 296
    new-instance v1, Lexpo/modules/localauthentication/LocalAuthenticationModule$special$$inlined$moduleRegistry$2;

    invoke-direct {v1, v0}, Lexpo/modules/localauthentication/LocalAuthenticationModule$special$$inlined$moduleRegistry$2;-><init>(Lexpo/modules/core/ModuleRegistryDelegate;)V

    check-cast v1, Lkotlin/jvm/functions/Function0;

    invoke-static {v1}, Lkotlin/LazyKt;->lazy(Lkotlin/jvm/functions/Function0;)Lkotlin/Lazy;

    move-result-object v0

    .line 288
    invoke-static {v0}, Lexpo/modules/localauthentication/LocalAuthenticationModule;->_get_currentActivity_$lambda-7(Lkotlin/Lazy;)Lexpo/modules/core/interfaces/ActivityProvider;

    move-result-object v0

    invoke-interface {v0}, Lexpo/modules/core/interfaces/ActivityProvider;->getCurrentActivity()Landroid/app/Activity;

    move-result-object v0

    return-object v0
.end method

.method private final getKeyguardManager()Landroid/app/KeyguardManager;
    .locals 2

    .line 284
    invoke-virtual {p0}, Lexpo/modules/localauthentication/LocalAuthenticationModule;->getContext()Landroid/content/Context;

    move-result-object v0

    const-string v1, "keyguard"

    invoke-virtual {v0, v1}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    move-result-object v0

    const-string v1, "null cannot be cast to non-null type android.app.KeyguardManager"

    invoke-static {v0, v1}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;Ljava/lang/String;)Ljava/lang/Object;

    check-cast v0, Landroid/app/KeyguardManager;

    return-object v0
.end method

.method private final getUIManager()Lexpo/modules/core/interfaces/services/UIManager;
    .locals 2

    .line 39
    iget-object v0, p0, Lexpo/modules/localauthentication/LocalAuthenticationModule;->uIManager$delegate:Lkotlin/Lazy;

    invoke-interface {v0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    move-result-object v0

    const-string v1, "<get-uIManager>(...)"

    invoke-static {v0, v1}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullExpressionValue(Ljava/lang/Object;Ljava/lang/String;)V

    check-cast v0, Lexpo/modules/core/interfaces/services/UIManager;

    return-object v0
.end method

.method private final isDeviceSecure()Z
    .locals 2

    .line 269
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    const/16 v1, 0x17

    if-lt v0, v1, :cond_0

    .line 270
    invoke-direct {p0}, Lexpo/modules/localauthentication/LocalAuthenticationModule;->getKeyguardManager()Landroid/app/KeyguardManager;

    move-result-object v0

    invoke-virtual {v0}, Landroid/app/KeyguardManager;->isDeviceSecure()Z

    move-result v0

    goto :goto_0

    .line 280
    :cond_0
    invoke-direct {p0}, Lexpo/modules/localauthentication/LocalAuthenticationModule;->getKeyguardManager()Landroid/app/KeyguardManager;

    move-result-object v0

    invoke-virtual {v0}, Landroid/app/KeyguardManager;->isKeyguardSecure()Z

    move-result v0

    :goto_0
    return v0
.end method

.method private final synthetic moduleRegistry()Lkotlin/Lazy;
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<T:",
            "Ljava/lang/Object;",
            ">()",
            "Lkotlin/Lazy<",
            "TT;>;"
        }
    .end annotation

    .line 41
    iget-object v0, p0, Lexpo/modules/localauthentication/LocalAuthenticationModule;->moduleRegistryDelegate:Lexpo/modules/core/ModuleRegistryDelegate;

    .line 294
    invoke-static {}, Lkotlin/jvm/internal/Intrinsics;->needClassReification()V

    new-instance v1, Lexpo/modules/localauthentication/LocalAuthenticationModule$moduleRegistry$$inlined$getFromModuleRegistry$1;

    invoke-direct {v1, v0}, Lexpo/modules/localauthentication/LocalAuthenticationModule$moduleRegistry$$inlined$getFromModuleRegistry$1;-><init>(Lexpo/modules/core/ModuleRegistryDelegate;)V

    check-cast v1, Lkotlin/jvm/functions/Function0;

    invoke-static {v1}, Lkotlin/LazyKt;->lazy(Lkotlin/jvm/functions/Function0;)Lkotlin/Lazy;

    move-result-object v0

    return-object v0
.end method


# virtual methods
.method public final authenticateAsync(Ljava/util/Map;Lexpo/modules/core/Promise;)V
    .locals 5
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "+",
            "Ljava/lang/Object;",
            ">;",
            "Lexpo/modules/core/Promise;",
            ")V"
        }
    .end annotation

    .annotation runtime Lexpo/modules/core/interfaces/ExpoMethod;
    .end annotation

    const-string v0, "options"

    invoke-static {p1, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    const-string v0, "promise"

    invoke-static {p2, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    .line 150
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    const/16 v1, 0x17

    if-ge v0, v1, :cond_0

    const-string p1, "E_NOT_SUPPORTED"

    const-string v0, "Cannot display biometric prompt on android versions below 6.0"

    .line 151
    invoke-interface {p2, p1, v0}, Lexpo/modules/core/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    return-void

    .line 154
    :cond_0
    invoke-direct {p0}, Lexpo/modules/localauthentication/LocalAuthenticationModule;->getCurrentActivity()Landroid/app/Activity;

    move-result-object v0

    if-nez v0, :cond_1

    const-string p1, "E_NOT_FOREGROUND"

    const-string v0, "Cannot display biometric prompt when the app is not in the foreground"

    .line 155
    invoke-interface {p2, p1, v0}, Lexpo/modules/core/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    return-void

    .line 158
    :cond_1
    invoke-direct {p0}, Lexpo/modules/localauthentication/LocalAuthenticationModule;->getKeyguardManager()Landroid/app/KeyguardManager;

    move-result-object v0

    invoke-virtual {v0}, Landroid/app/KeyguardManager;->isDeviceSecure()Z

    move-result v0

    const-string v1, "warning"

    const-string v2, "error"

    const/4 v3, 0x0

    const-string v4, "success"

    if-nez v0, :cond_2

    .line 160
    new-instance p1, Landroid/os/Bundle;

    invoke-direct {p1}, Landroid/os/Bundle;-><init>()V

    .line 161
    invoke-virtual {p1, v4, v3}, Landroid/os/Bundle;->putBoolean(Ljava/lang/String;Z)V

    const-string v0, "not_enrolled"

    .line 162
    invoke-virtual {p1, v2, v0}, Landroid/os/Bundle;->putString(Ljava/lang/String;Ljava/lang/String;)V

    const-string v0, "KeyguardManager#isDeviceSecure() returned false"

    .line 163
    invoke-virtual {p1, v1, v0}, Landroid/os/Bundle;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 159
    invoke-interface {p2, p1}, Lexpo/modules/core/Promise;->resolve(Ljava/lang/Object;)V

    return-void

    .line 168
    :cond_2
    invoke-direct {p0}, Lexpo/modules/localauthentication/LocalAuthenticationModule;->getCurrentActivity()Landroid/app/Activity;

    move-result-object v0

    check-cast v0, Landroidx/fragment/app/FragmentActivity;

    if-nez v0, :cond_3

    .line 171
    new-instance p1, Landroid/os/Bundle;

    invoke-direct {p1}, Landroid/os/Bundle;-><init>()V

    .line 172
    invoke-virtual {p1, v4, v3}, Landroid/os/Bundle;->putBoolean(Ljava/lang/String;Z)V

    const-string v0, "not_available"

    .line 173
    invoke-virtual {p1, v2, v0}, Landroid/os/Bundle;->putString(Ljava/lang/String;Ljava/lang/String;)V

    const-string v0, "getCurrentActivity() returned null"

    .line 174
    invoke-virtual {p1, v1, v0}, Landroid/os/Bundle;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 170
    invoke-interface {p2, p1}, Lexpo/modules/core/Promise;->resolve(Ljava/lang/Object;)V

    return-void

    .line 182
    :cond_3
    invoke-direct {p0}, Lexpo/modules/localauthentication/LocalAuthenticationModule;->getUIManager()Lexpo/modules/core/interfaces/services/UIManager;

    move-result-object v1

    new-instance v2, Lexpo/modules/localauthentication/LocalAuthenticationModule$$ExternalSyntheticLambda1;

    invoke-direct {v2, p0, p2, p1, v0}, Lexpo/modules/localauthentication/LocalAuthenticationModule$$ExternalSyntheticLambda1;-><init>(Lexpo/modules/localauthentication/LocalAuthenticationModule;Lexpo/modules/core/Promise;Ljava/util/Map;Landroidx/fragment/app/FragmentActivity;)V

    invoke-interface {v1, v2}, Lexpo/modules/core/interfaces/services/UIManager;->runOnUiQueueThread(Ljava/lang/Runnable;)V

    return-void
.end method

.method public final cancelAuthenticate(Lexpo/modules/core/Promise;)V
    .locals 2
    .annotation runtime Lexpo/modules/core/interfaces/ExpoMethod;
    .end annotation

    const-string v0, "promise"

    invoke-static {p1, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    .line 241
    invoke-direct {p0}, Lexpo/modules/localauthentication/LocalAuthenticationModule;->getUIManager()Lexpo/modules/core/interfaces/services/UIManager;

    move-result-object v0

    new-instance v1, Lexpo/modules/localauthentication/LocalAuthenticationModule$$ExternalSyntheticLambda0;

    invoke-direct {v1, p0, p1}, Lexpo/modules/localauthentication/LocalAuthenticationModule$$ExternalSyntheticLambda0;-><init>(Lexpo/modules/localauthentication/LocalAuthenticationModule;Lexpo/modules/core/Promise;)V

    invoke-interface {v0, v1}, Lexpo/modules/core/interfaces/services/UIManager;->runOnUiQueueThread(Ljava/lang/Runnable;)V

    return-void
.end method

.method public final getEnrolledLevelAsync(Lexpo/modules/core/Promise;)V
    .locals 3
    .annotation runtime Lexpo/modules/core/interfaces/ExpoMethod;
    .end annotation

    const-string v0, "promise"

    invoke-static {p1, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    .line 137
    iget v0, p0, Lexpo/modules/localauthentication/LocalAuthenticationModule;->SECURITY_LEVEL_NONE:I

    .line 138
    invoke-direct {p0}, Lexpo/modules/localauthentication/LocalAuthenticationModule;->isDeviceSecure()Z

    move-result v1

    if-eqz v1, :cond_0

    .line 139
    iget v0, p0, Lexpo/modules/localauthentication/LocalAuthenticationModule;->SECURITY_LEVEL_SECRET:I

    .line 141
    :cond_0
    iget-object v1, p0, Lexpo/modules/localauthentication/LocalAuthenticationModule;->biometricManager:Landroidx/biometric/BiometricManager;

    const/16 v2, 0xff

    invoke-virtual {v1, v2}, Landroidx/biometric/BiometricManager;->canAuthenticate(I)I

    move-result v1

    if-nez v1, :cond_1

    .line 143
    iget v0, p0, Lexpo/modules/localauthentication/LocalAuthenticationModule;->SECURITY_LEVEL_BIOMETRIC:I

    .line 145
    :cond_1
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    move-result-object v0

    invoke-interface {p1, v0}, Lexpo/modules/core/Promise;->resolve(Ljava/lang/Object;)V

    return-void
.end method

.method public getName()Ljava/lang/String;
    .locals 1

    const-string v0, "ExpoLocalAuthentication"

    return-object v0
.end method

.method public final hasHardwareAsync(Lexpo/modules/core/Promise;)V
    .locals 2
    .annotation runtime Lexpo/modules/core/interfaces/ExpoMethod;
    .end annotation

    const-string v0, "promise"

    invoke-static {p1, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    .line 125
    iget-object v0, p0, Lexpo/modules/localauthentication/LocalAuthenticationModule;->biometricManager:Landroidx/biometric/BiometricManager;

    const/16 v1, 0xff

    invoke-virtual {v0, v1}, Landroidx/biometric/BiometricManager;->canAuthenticate(I)I

    move-result v0

    const/16 v1, 0xc

    if-eq v0, v1, :cond_0

    const/4 v0, 0x1

    goto :goto_0

    :cond_0
    const/4 v0, 0x0

    .line 126
    :goto_0
    invoke-static {v0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    move-result-object v0

    invoke-interface {p1, v0}, Lexpo/modules/core/Promise;->resolve(Ljava/lang/Object;)V

    return-void
.end method

.method public final isEnrolledAsync(Lexpo/modules/core/Promise;)V
    .locals 2
    .annotation runtime Lexpo/modules/core/interfaces/ExpoMethod;
    .end annotation

    const-string v0, "promise"

    invoke-static {p1, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    .line 131
    iget-object v0, p0, Lexpo/modules/localauthentication/LocalAuthenticationModule;->biometricManager:Landroidx/biometric/BiometricManager;

    const/16 v1, 0xff

    invoke-virtual {v0, v1}, Landroidx/biometric/BiometricManager;->canAuthenticate(I)I

    move-result v0

    if-nez v0, :cond_0

    const/4 v0, 0x1

    goto :goto_0

    :cond_0
    const/4 v0, 0x0

    .line 132
    :goto_0
    invoke-static {v0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    move-result-object v0

    invoke-interface {p1, v0}, Lexpo/modules/core/Promise;->resolve(Ljava/lang/Object;)V

    return-void
.end method

.method public onActivityResult(Landroid/app/Activity;IILandroid/content/Intent;)V
    .locals 1

    const-string v0, "activity"

    invoke-static {p1, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    .line 252
    instance-of v0, p1, Landroidx/fragment/app/FragmentActivity;

    if-eqz v0, :cond_1

    .line 253
    check-cast p1, Landroidx/fragment/app/FragmentActivity;

    invoke-virtual {p1}, Landroidx/fragment/app/FragmentActivity;->getSupportFragmentManager()Landroidx/fragment/app/FragmentManager;

    move-result-object p1

    const-string v0, "androidx.biometric.BiometricFragment"

    invoke-virtual {p1, v0}, Landroidx/fragment/app/FragmentManager;->findFragmentByTag(Ljava/lang/String;)Landroidx/fragment/app/Fragment;

    move-result-object p1

    if-nez p1, :cond_0

    goto :goto_0

    :cond_0
    const v0, 0xffff

    and-int/2addr p2, v0

    .line 254
    invoke-virtual {p1, p2, p3, p4}, Landroidx/fragment/app/Fragment;->onActivityResult(IILandroid/content/Intent;)V

    :cond_1
    :goto_0
    return-void
.end method

.method public onCreate(Lexpo/modules/core/ModuleRegistry;)V
    .locals 1

    const-string v0, "moduleRegistry"

    invoke-static {p1, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    .line 86
    iget-object v0, p0, Lexpo/modules/localauthentication/LocalAuthenticationModule;->moduleRegistryDelegate:Lexpo/modules/core/ModuleRegistryDelegate;

    invoke-virtual {v0, p1}, Lexpo/modules/core/ModuleRegistryDelegate;->onCreate(Lexpo/modules/core/ModuleRegistry;)V

    .line 87
    invoke-direct {p0}, Lexpo/modules/localauthentication/LocalAuthenticationModule;->getUIManager()Lexpo/modules/core/interfaces/services/UIManager;

    move-result-object p1

    move-object v0, p0

    check-cast v0, Lexpo/modules/core/interfaces/ActivityEventListener;

    invoke-interface {p1, v0}, Lexpo/modules/core/interfaces/services/UIManager;->registerActivityEventListener(Lexpo/modules/core/interfaces/ActivityEventListener;)V

    return-void
.end method

.method public onNewIntent(Landroid/content/Intent;)V
    .locals 1

    const-string v0, "intent"

    invoke-static {p1, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    return-void
.end method

.method public final supportedAuthenticationTypesAsync(Lexpo/modules/core/Promise;)V
    .locals 3
    .annotation runtime Lexpo/modules/core/interfaces/ExpoMethod;
    .end annotation

    const-string v0, "promise"

    invoke-static {p1, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    .line 92
    iget-object v0, p0, Lexpo/modules/localauthentication/LocalAuthenticationModule;->biometricManager:Landroidx/biometric/BiometricManager;

    const/16 v1, 0xff

    invoke-virtual {v0, v1}, Landroidx/biometric/BiometricManager;->canAuthenticate(I)I

    move-result v0

    .line 93
    new-instance v1, Ljava/util/ArrayList;

    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    check-cast v1, Ljava/util/List;

    const/16 v2, 0xc

    if-ne v0, v2, :cond_0

    .line 95
    invoke-interface {p1, v1}, Lexpo/modules/core/Promise;->resolve(Ljava/lang/Object;)V

    return-void

    .line 101
    :cond_0
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    const/16 v2, 0x17

    if-lt v0, v2, :cond_1

    .line 102
    iget-object v0, p0, Lexpo/modules/localauthentication/LocalAuthenticationModule;->packageManager:Landroid/content/pm/PackageManager;

    const-string v2, "android.hardware.fingerprint"

    invoke-virtual {v0, v2}, Landroid/content/pm/PackageManager;->hasSystemFeature(Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_1

    .line 103
    iget v0, p0, Lexpo/modules/localauthentication/LocalAuthenticationModule;->AUTHENTICATION_TYPE_FINGERPRINT:I

    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    move-result-object v0

    invoke-interface {v1, v0}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 106
    :cond_1
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    const/16 v2, 0x1d

    if-lt v0, v2, :cond_3

    .line 107
    iget-object v0, p0, Lexpo/modules/localauthentication/LocalAuthenticationModule;->packageManager:Landroid/content/pm/PackageManager;

    const-string v2, "android.hardware.biometrics.face"

    invoke-virtual {v0, v2}, Landroid/content/pm/PackageManager;->hasSystemFeature(Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_2

    .line 108
    iget v0, p0, Lexpo/modules/localauthentication/LocalAuthenticationModule;->AUTHENTICATION_TYPE_FACIAL_RECOGNITION:I

    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    move-result-object v0

    invoke-interface {v1, v0}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 110
    :cond_2
    iget-object v0, p0, Lexpo/modules/localauthentication/LocalAuthenticationModule;->packageManager:Landroid/content/pm/PackageManager;

    const-string v2, "android.hardware.biometrics.iris"

    invoke-virtual {v0, v2}, Landroid/content/pm/PackageManager;->hasSystemFeature(Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_3

    .line 111
    iget v0, p0, Lexpo/modules/localauthentication/LocalAuthenticationModule;->AUTHENTICATION_TYPE_IRIS:I

    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    move-result-object v0

    invoke-interface {v1, v0}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 116
    :cond_3
    iget-object v0, p0, Lexpo/modules/localauthentication/LocalAuthenticationModule;->packageManager:Landroid/content/pm/PackageManager;

    const-string v2, "com.samsung.android.bio.face"

    invoke-virtual {v0, v2}, Landroid/content/pm/PackageManager;->hasSystemFeature(Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_4

    iget v0, p0, Lexpo/modules/localauthentication/LocalAuthenticationModule;->AUTHENTICATION_TYPE_FACIAL_RECOGNITION:I

    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    move-result-object v0

    invoke-interface {v1, v0}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    move-result v0

    if-nez v0, :cond_4

    .line 117
    iget v0, p0, Lexpo/modules/localauthentication/LocalAuthenticationModule;->AUTHENTICATION_TYPE_FACIAL_RECOGNITION:I

    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    move-result-object v0

    invoke-interface {v1, v0}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 120
    :cond_4
    invoke-interface {p1, v1}, Lexpo/modules/core/Promise;->resolve(Ljava/lang/Object;)V

    return-void
.end method
