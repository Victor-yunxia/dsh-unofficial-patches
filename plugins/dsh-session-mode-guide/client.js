window.__ModuleLoader__.load({
  id: 'dsh-session-mode-guide',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const NS = 'sessionModeGuide'

    const dictionaries = {
      en: {
        nav: 'Session mode guide',
        sessionModes: 'Session modes',
        title: 'Session modes and Computer Use',
        intro: 'This community plugin adds a guide page. It does not change modes, defaults, switches, or session behavior.',
        advancedHint: 'Chat mode and Legacy mode (formerly Standard mode) can be enabled or disabled in Advanced settings.',
        advancedBody: '{settings} → {sessionModes}: choose {advanced} beside {builtIn}.',
        cuaTitle: 'Computer Use preferences',
        cuaBody: 'The upstream guide for npm/Web 0.4.1-alpha.1 says {preferences} shows only {allow}. {preview} appears only in Desktop, and {animations} requires a build that includes the animator executable. Check your own {preferences} page for this build.',
        settingsLabel: 'Settings',
        builtIn: 'Built-in',
        advancedSettings: 'Advanced settings',
        preferences: 'Preferences',
        allow: 'Allow requests to use the system mouse and keyboard',
        preview: 'Show live previews',
        animations: 'Show operation animations',
      },
      zh: {
        nav: '会话模式指南',
        sessionModes: '会话模式',
        title: '会话模式与自动电脑操作',
        intro: '本社区插件只新增一个说明页，不修改模式、默认值、开关或会话行为。',
        advancedHint: '聊天模式、传统模式（原标准模式）可在「高级设置」中启用或关闭。',
        advancedBody: '{settings} → {sessionModes}：选择「{builtIn}」旁的「{advanced}」。',
        cuaTitle: '自动电脑操作偏好设置',
        cuaBody: '上游文档在 npm/Web 0.4.1-alpha.1 范围内说明：{preferences}只显示「{allow}」；「{preview}」仅在桌面端出现；「{animations}」需要带 animator 可执行文件的构建。请以当前构建的{preferences}页为准。',
        settingsLabel: '设置',
        builtIn: '内置',
        advancedSettings: '高级设置',
        preferences: '偏好设置',
        allow: '允许请求使用系统鼠标和键盘',
        preview: '显示实时预览',
        animations: '显示操作动画',
      },
      ja: {
        nav: 'セッションモードガイド',
        sessionModes: 'セッションモード',
        title: 'セッションモードと Computer Use',
        intro: 'このコミュニティプラグインはガイドページを追加するだけで、モード、既定値、スイッチ、セッションの動作は変更しません。',
        advancedHint: 'チャットモード、レガシーモード（旧標準モード）は「詳細設定」で有効または無効にできます。',
        advancedBody: '{settings} → {sessionModes} を開き、{builtIn} の横にある {advanced} を選択します。',
        cuaTitle: 'Computer Use の環境設定',
        cuaBody: 'npm/Web 0.4.1-alpha.1 を対象とした上流ガイドでは、{preferences}に「{allow}」だけが表示されます。「{preview}」はデスクトップ版にのみ表示され、「{animations}」には animator 実行ファイルを含むビルドが必要です。このビルドの{preferences}ページで確認してください。',
        settingsLabel: '設定',
        builtIn: '組み込み',
        advancedSettings: '詳細設定',
        preferences: '環境設定',
        allow: 'システムのマウスとキーボードの使用リクエストを許可',
        preview: 'ライブプレビューを表示',
        animations: '操作アニメーションを表示',
      },
      es: {
        nav: 'Guía de modos de sesión',
        sessionModes: 'Modos de sesión',
        title: 'Modos de sesión y Uso de la computadora',
        intro: 'Este complemento de la comunidad solo añade una página de guía. No cambia los modos, los valores predeterminados, los interruptores ni el comportamiento de las sesiones.',
        advancedHint: 'Modo chat y Modo clásico (antes Modo estándar) se pueden activar o desactivar en Configuración avanzada.',
        advancedBody: '{settings} → {sessionModes}: elige {advanced} junto a {builtIn}.',
        cuaTitle: 'Preferencias de Uso de la computadora',
        cuaBody: 'La guía upstream para npm/Web 0.4.1-alpha.1 indica que {preferences} solo muestra {allow}. {preview} aparece solo en Desktop y {animations} requiere una compilación que incluya el ejecutable del animador. Consulta la página {preferences} de tu compilación.',
        settingsLabel: 'Configuración',
        builtIn: 'Incorporado',
        advancedSettings: 'Configuración avanzada',
        preferences: 'Preferencias',
        allow: 'Permitir solicitudes para usar el ratón y el teclado del sistema',
        preview: 'Mostrar vistas previas en vivo',
        animations: 'Mostrar animaciones de operación',
      },
      fr: {
        nav: 'Guide des modes de session',
        sessionModes: 'Modes de session',
        title: 'Modes de session et Utilisation de l’ordinateur',
        intro: 'Ce plugin communautaire ajoute uniquement une page de guide. Il ne modifie ni les modes, ni les valeurs par défaut, ni les interrupteurs, ni le comportement des sessions.',
        advancedHint: 'Le mode discussion et le mode classique (anciennement Mode standard) peuvent être activés ou désactivés dans « Paramètres avancés ».',
        advancedBody: '{settings} → {sessionModes} : choisissez {advanced} à côté de {builtIn}.',
        cuaTitle: 'Préférences d’Utilisation de l’ordinateur',
        cuaBody: 'Le guide amont pour npm/Web 0.4.1-alpha.1 indique que {preferences} affiche uniquement {allow}. {preview} n’apparaît que dans Desktop et {animations} nécessite une version contenant l’exécutable de l’animateur. Vérifiez la page {preferences} de votre version.',
        settingsLabel: 'Paramètres',
        builtIn: 'Intégré',
        advancedSettings: 'Paramètres avancés',
        preferences: 'Préférences',
        allow: 'Autoriser les demandes d’utilisation de la souris et du clavier du système',
        preview: 'Afficher les aperçus en direct',
        animations: 'Afficher les animations d’opération',
      },
      de: {
        nav: 'Leitfaden für Sitzungsmodi',
        sessionModes: 'Sitzungsmodi',
        title: 'Sitzungsmodi und Computernutzung',
        intro: 'Dieses Community-Plugin fügt nur eine Leitfadenseite hinzu. Es ändert keine Modi, Standardwerte, Schalter oder das Verhalten von Sitzungen.',
        advancedHint: 'Chatmodus und klassischer Modus (zuvor Standardmodus) können unter „Erweiterte Einstellungen“ aktiviert oder deaktiviert werden.',
        advancedBody: '{settings} → {sessionModes}: Wählen Sie {advanced} neben {builtIn}.',
        cuaTitle: 'Einstellungen für Computernutzung',
        cuaBody: 'Der Upstream-Leitfaden für npm/Web 0.4.1-alpha.1 besagt, dass {preferences} nur {allow} zeigt. {preview} erscheint nur in Desktop, und {animations} erfordert einen Build mit der Animator-Anwendung. Prüfen Sie die Seite {preferences} Ihrer eigenen Installation.',
        settingsLabel: 'Einstellungen',
        builtIn: 'Eingebaut',
        advancedSettings: 'Erweiterte Einstellungen',
        preferences: 'Einstellungen',
        allow: 'Anfragen zur Nutzung von Systemmaus und Systemtastatur erlauben',
        preview: 'Live-Vorschauen anzeigen',
        animations: 'Bedienanimationen anzeigen',
      },
      ru: {
        nav: 'Руководство по режимам сеанса',
        sessionModes: 'Режимы сеанса',
        title: 'Режимы сеанса и Computer Use',
        intro: 'Этот плагин сообщества добавляет только страницу-руководство. Он не изменяет режимы, значения по умолчанию, переключатели или поведение сеансов.',
        advancedHint: 'Режим чата и классический режим (ранее «Стандартный режим») можно включить или отключить в разделе «Дополнительные настройки».',
        advancedBody: '{settings} → {sessionModes}: выберите {advanced} рядом с {builtIn}.',
        cuaTitle: 'Настройки Computer Use',
        cuaBody: 'Руководство для npm/Web 0.4.1-alpha.1 сообщает, что в разделе {preferences} отображается только {allow}. {preview} появляется только в Desktop, а {animations} требует сборки с исполняемым файлом аниматора. Проверьте раздел {preferences} в своей сборке.',
        settingsLabel: 'Настройки',
        builtIn: 'Встроенный',
        advancedSettings: 'Дополнительные настройки',
        preferences: 'Настройки',
        allow: 'Разрешить запросы на использование системной мыши и клавиатуры',
        preview: 'Показывать предпросмотр в реальном времени',
        animations: 'Показывать анимации операций',
      },
      pt: {
        nav: 'Guia de modos de sessão',
        sessionModes: 'Modos de sessão',
        title: 'Modos de sessão e Uso do computador',
        intro: 'Este plugin da comunidade adiciona apenas uma página de guia. Ele não altera modos, padrões, interruptores ou o comportamento das sessões.',
        advancedHint: 'O modo de conversa e o modo clássico (antes Modo padrão) podem ser ativados ou desativados em Configurações avançadas.',
        advancedBody: '{settings} → {sessionModes}: escolha {advanced} ao lado de {builtIn}.',
        cuaTitle: 'Preferências de Uso do computador',
        cuaBody: 'O guia upstream para npm/Web 0.4.1-alpha.1 informa que {preferences} mostra apenas {allow}. {preview} aparece somente no Desktop, e {animations} exige uma build que inclua o executável do animador. Verifique a página {preferences} da sua build.',
        settingsLabel: 'Configurações',
        builtIn: 'Integrado',
        advancedSettings: 'Configurações avançadas',
        preferences: 'Preferências',
        allow: 'Permitir solicitações para usar o mouse e o teclado do sistema',
        preview: 'Mostrar pré-visualizações ao vivo',
        animations: 'Mostrar animações de operação',
      },
    }

    const sectionStyle = {
      maxWidth: '720px',
      color: 'var(--dsw-alias-label-primary)',
      fontFamily: 'inherit',
      fontSize: '14px',
      lineHeight: '1.6',
    }
    const titleStyle = {
      margin: '0 0 8px',
      fontSize: '22px',
      lineHeight: '30px',
      fontWeight: 600,
    }
    const introStyle = {
      margin: '0 0 18px',
      color: 'var(--dsw-alias-label-secondary)',
      fontSize: '13px',
      lineHeight: '20px',
    }
    const cardStyle = {
      padding: '16px 18px',
      marginTop: '14px',
      border: '1px solid var(--dsw-alias-border-l1)',
      borderRadius: '12px',
      background: 'var(--dsw-alias-bg-layer-1)',
    }
    const hintStyle = {
      margin: '0 0 8px',
      fontSize: '14px',
      lineHeight: '22px',
      fontWeight: 500,
      color: 'var(--dsw-alias-label-primary)',
    }
    const cardTitleStyle = {
      margin: '0 0 8px',
      fontSize: '15px',
      lineHeight: '22px',
      fontWeight: 600,
      color: 'var(--dsw-alias-label-primary)',
    }
    const bodyStyle = {
      margin: '0',
      fontSize: '13px',
      lineHeight: '21px',
      color: 'var(--dsw-alias-label-secondary)',
    }

    function GuideSection(props) {
      const t = props.t
      return h(
        'section',
        { style: sectionStyle, 'aria-labelledby': 'session-mode-guide-title' },
        h('h2', { id: 'session-mode-guide-title', style: titleStyle }, t('title')),
        h('p', { style: introStyle }, t('intro')),
        h(
          'div',
          { style: cardStyle },
          h('p', { style: hintStyle }, t('advancedHint')),
          h(
            'p',
            { style: bodyStyle },
            t('advancedBody', {
              settings: t('settingsLabel'),
              sessionModes: t('sessionModes'),
              advanced: t('advancedSettings'),
              builtIn: t('builtIn'),
            }),
          ),
        ),
        h(
          'div',
          { style: cardStyle },
          h('h3', { style: cardTitleStyle }, t('cuaTitle')),
          h(
            'p',
            { style: bodyStyle },
            t('cuaBody', {
              preferences: t('preferences'),
              allow: t('allow'),
              preview: t('preview'),
              animations: t('animations'),
            }),
          ),
        ),
      )
    }

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        ctx.effect(
          () => ctx.locale.register(NS, dictionaries),
          'session-mode-guide: locale dictionaries',
        )
        const t = ctx.locale.bind(NS)
        ctx.slots.inject('settings.section', () =>
          ctx.slots.register(
            {
              name: 'settings.section',
              id: 'session-mode-guide',
              order: 21,
              label: () => t('nav'),
              locale: NS,
            },
            GuideSection,
          ),
        )
      },
    }
  },
})
