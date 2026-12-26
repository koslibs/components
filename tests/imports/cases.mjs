// Keep representative bundle scenarios here; public entrypoint checks cover every component.
export const importCases = [
    {
        component: 'Chips',
        imports: ['Chips', 'Chip'],
        render: '<Chips defaultValue="2026-12-08/2026-12-21"><Chip value="week">IMPORT_TEST_CHIPS</Chip><Chip type="date-range">Custom range</Chip></Chips>',
        includes: {
            js: [/IMPORT_TEST_CHIPS/, /TypographyText/, /Choose dates/],
            css: [
                /var\(--action-color-selected\)/,
                /var\(--action-color-selected-disabled\)/,
                /flex-wrap:\s*wrap/,
                /@font-face/,
                /--datepicker-panel-width/,
                /--popover-/,
            ],
            assets: [/inter-latin-wght-normal[^/\\]*\.woff2$/m],
        },
        excludes: {
            js: [/displayName\s*=\s*["'](?:Select|Modal|Sidepanel)["']/],
            css: [/--select-/, /--modal-/, /--sidepanel-/],
        },
    },
    {
        component: 'Chips',
        name: 'RootComposedChips',
        rootImport: true,
        imports: ['Chips', 'Chip'],
        render: '<Chips><Chip value="all">IMPORT_TEST_ROOT_CHIPS</Chip><Chip type="date-single">Date</Chip></Chips>',
        includes: {
            js: [/IMPORT_TEST_ROOT_CHIPS/, /Choose date/],
            css: [/--chips-/, /--datepicker-/],
        },
        excludes: { css: [/--select-/, /--modal-/, /--sidepanel-/] },
    },
    {
        component: 'Datepicker',
        name: 'RootDateParsers',
        rootImport: true,
        imports: ['parseDate', 'parseDateRange'],
        render: '<span>{parseDate("2026-12-08")?.getDate()}{parseDateRange("2026-12-08/2026-12-21")?.to.getDate()}</span>',
        includes: { js: [/setFullYear/, /setHours/] },
        excludes: { css: [/--datepicker-/, /--chips-/, /--input-/, /@font-face/] },
    },
    {
        component: 'Datepicker',
        imports: [
            'Datepicker',
            'DatepickerPanel',
            'DatepickerPopover',
            'parseDate',
            'parseDateRange',
        ],
        render: '<><Datepicker label="IMPORT_TEST_DATEPICKER" defaultValue="2026-10-25" /><DatepickerPanel mode="range" defaultValue={{ from: "2026-12-28", to: "2027-01-04" }} /><DatepickerPopover open={false} anchorElement={null} /><span>{parseDate("2026-12-08")?.getDate()}{parseDateRange("2026-12-08/2026-12-21")?.to.getDate()}</span></>',
        includes: {
            js: [
                /IMPORT_TEST_DATEPICKER/,
                /Choose dates/,
                /Datepicker/,
                /M5\.625 2\.25V3\.9375/,
                /M12\.375 2\.25L5\.625 9L12\.375 15\.75/,
            ],
            css: [
                /--datepicker-panel-width/,
                /var\(--action-color-selected\)/,
                /::-webkit-scrollbar-button/,
                /var\(--color-neutral-0\)/,
                /--button-/,
                /--popover-/,
            ],
        },
        excludes: {
            js: [/displayName\s*=\s*["'](?:Select|Modal|Sidepanel)["']/],
            css: [/--select-/, /--modal-/, /--sidepanel-/],
        },
    },
    {
        component: 'Sidepanel',
        imports: ['Sidepanel', 'Header', 'Content', 'Footer'],
        render: '<Sidepanel open aria-label="Import test"><Header title="IMPORT_TEST_SIDEPANEL" /><Content>Content</Content><Footer primary={<button>Save</button>} secondary={<button>Cancel</button>} /></Sidepanel>',
        includes: {
            js: [/IMPORT_TEST_SIDEPANEL/, /showModal/, /SidepanelFooter/, /TypographyText/],
            css: [
                /var\(--color-neutral-200\)/,
                /--sidepanel-animation-duration/,
                /var\(--color-neutral-700\)/,
                /::-webkit-scrollbar-button/,
                /translate(?:X)?\(100%\)/,
                /::backdrop/,
                /@font-face/,
            ],
            assets: [/inter-latin-wght-normal[^/\\]*\.woff2$/m],
        },
        excludes: {
            js: [
                /data-sidepanel-footer-sticky/,
                /displayName\s*=\s*["'](?:Select|Input|Textarea|Collapse|Popover|TypographyTitle)["']/,
            ],
            css: [
                /data-sidepanel-footer-sticky/,
                /--select-/,
                /--input-(?!color-)/,
                /--popover-/,
                /--collapse-/,
            ],
        },
    },
    {
        component: 'Skeleton',
        render: '<Skeleton dataTestId="IMPORT_TEST_SKELETON" style={{ height: 176 }} />',
        includes: {
            js: [/IMPORT_TEST_SKELETON/],
            css: [
                /var\(--skeleton-color-fill\)/,
                /var\(--skeleton-color-fill-inverse\)/,
                /--skeleton-animation-duration/,
            ],
        },
        excludes: {
            js: [/displayName\s*=\s*["'](?:Button|Spinner|Space|Input|TypographyText)["']/],
            css: [
                /--button-/,
                /--spinner-/,
                /--input-(?!color-)/,
                /--typography-(?!color-)/,
                /@font-face/,
            ],
            assets: [/\.woff2$/m],
        },
    },
    {
        component: 'Space',
        render: '<Space direction="horizontal" size={12} wrap><span>IMPORT_TEST_SPACE</span><span>Second</span></Space>',
        includes: {
            js: [/IMPORT_TEST_SPACE/],
            css: [/display:\s*inline-flex/, /--space-gap/, /--size-12/],
        },
        excludes: {
            js: [/displayName\s*=\s*["'](?:Button|Spinner|Input|Select|TypographyText)["']/],
            css: [
                /--button-/,
                /--input-(?!color-)/,
                /--select-/,
                /--typography-(?!color-)/,
                /@font-face/,
            ],
            assets: [/\.woff2$/m],
        },
    },
    {
        component: 'Status',
        render: '<Status color="sand" message="IMPORT_TEST_STATUS" uppercase />',
        includes: {
            js: [/IMPORT_TEST_STATUS/, /TypographyText/],
            css: [
                /--status-color-sand-background/,
                /--status-geometry-height-20/,
                /var\(--status-color-positive-foreground\)/,
                /text-overflow:\s*ellipsis/,
                /@font-face/,
            ],
            assets: [/inter-latin-wght-normal[^/\\]*\.woff2$/m],
        },
        excludes: {
            js: [/displayName\s*=\s*["'](?:Button|Spinner|TypographyTitle|Tabs|Input)["']/],
            css: [/--button-/, /--spinner-/, /--tabs-/, /--input-(?!color-)/],
        },
    },
    {
        component: 'Switch',
        rootImport: true,
        render: '<Switch defaultChecked aria-label="IMPORT_TEST_SWITCH" />',
        includes: {
            js: [/IMPORT_TEST_SWITCH/],
            css: [
                /var\(--action-color-selected-disabled\)/,
                /--switch-width/,
                /--switch-thumb-size/,
            ],
        },
        excludes: { css: [/--chips-/, /--button-/, /@font-face/] },
    },
    {
        component: 'Tabs',
        imports: ['Tabs', 'Tab'],
        render: '<Tabs><Tab id="overview" title="IMPORT_TEST_TABS" count={0} /></Tabs>',
        includes: {
            js: [/IMPORT_TEST_TABS/, /Tabs accepts only Tab elements/, /TypographyText/],
            css: [
                /var\(--color-orange-700\)/,
                /var\(--color-neutral-700\)/,
                /--typography-font-size-14/,
                /@font-face/,
            ],
            assets: [/inter-latin-wght-normal[^/\\]*\.woff2$/m],
        },
        excludes: {
            js: [
                /displayName\s*=\s*["'](?:Button|Spinner|Input|Textarea|Popover|Collapse|TypographyTitle)["']/,
            ],
            css: [/--button-/, /--spinner-/, /--input-(?!color-)/],
        },
    },
    {
        component: 'Portal',
        render: '<Portal><span>IMPORT_TEST_PORTAL</span></Portal>',
        includes: { js: [/IMPORT_TEST_PORTAL/] },
        excludes: {
            js: [
                /displayName\s*=\s*["'](?:Input|Textarea|Modal|Popover|Collapse|Button|Spinner|TypographyText|TypographyTitle)["']/,
            ],
            css: [
                /--(?:input|textarea|modal|popover|collapse|button|spinner|typography)-/,
                /@font-face/,
            ],
            assets: [/\.woff2$/m],
        },
    },
    {
        component: 'Input',
        render: '<Input label="IMPORT_TEST_INPUT" defaultValue="Value" clear />',
        includes: {
            js: [/IMPORT_TEST_INPUT/, /Очистить поле/, /M7\.5 9L2\.25 4\.125/],
            css: [/var\(--color-neutral-0\)/, /var\(--border-color-negative\)/, /@font-face/],
            assets: [/inter-latin-wght-normal[^/\\]*\.woff2$/m],
        },
        excludes: {
            js: [/displayName\s*=\s*["'](?:Textarea|Modal|Popover|Collapse|TypographyTitle)["']/],
            css: [/--modal-/, /--popover-/, /--collapse-/],
        },
    },
    {
        component: 'Select',
        render: '<Select label="IMPORT_TEST_SELECT" options={[{ id: "cash", label: "Кэш" }]} multiple searchable clear defaultValue={["cash"]} />',
        includes: {
            js: [/IMPORT_TEST_SELECT/, /Поиск по списку/, /availableSize/],
            css: [
                /--select-options-gap/,
                /var\(--action-color-selected-active\)/,
                /var\(--shadow-s\)/,
                /var\(--color-neutral-0\)/,
                /--popover-available-height/,
                /text-overflow:\s*ellipsis/,
                /@font-face/,
            ],
            assets: [/inter-latin-wght-normal[^/\\]*\.woff2$/m],
        },
        excludes: {
            js: [
                /displayName\s*=\s*["'](?:Textarea|Modal|Collapse|Tabs|Status|TypographyTitle)["']/,
            ],
            css: [/--modal-/, /--collapse-/, /--tabs-/, /--status-(?!color-)/, /--textarea-/],
        },
    },
    {
        component: 'Textarea',
        render: '<Textarea label="IMPORT_TEST_TEXTAREA" defaultValue="Value" clear autosize />',
        includes: {
            js: [/IMPORT_TEST_TEXTAREA/, /Очистить поле/, /M7\.5 9L2\.25 4\.125/],
            css: [/--textarea-line-height/, /var\(--color-neutral-0\)/, /@font-face/],
            assets: [/inter-latin-wght-normal[^/\\]*\.woff2$/m],
        },
        excludes: {
            js: [/displayName\s*=\s*["'](?:Input|Modal|Popover|Collapse|TypographyTitle)["']/],
            css: [/--modal-/, /--popover-/, /--collapse-/],
        },
    },
    {
        component: 'Modal',
        render: '<Modal open aria-label="Import test">IMPORT_TEST_MODAL</Modal>',
        includes: {
            js: [/IMPORT_TEST_MODAL/, /showModal/],
            css: [
                /var\(--color-neutral-200\)/,
                /::backdrop/,
                /--modal-padding/,
                /var\(--overlay-color-backdrop\)/,
                /@font-face/,
            ],
            assets: [/inter-latin-wght-normal[^/\\]*\.woff2$/m],
        },
        excludes: {
            js: [/displayName\s*=\s*["'](?:Popover|Collapse|TypographyTitle)["']/],
            css: [/--popover-/, /--collapse-/],
        },
    },
    {
        component: 'Collapse',
        render: '<Collapse defaultExpanded collapsedLabel="Details" showLeftChevron>IMPORT_TEST_COLLAPSE</Collapse>',
        includes: {
            js: [/IMPORT_TEST_COLLAPSE/, /M4\.5 6\.75L9 11\.25L13\.5 6\.75/, /TypographyText/],
            css: [
                /var\(--typography-color-primary\)/,
                /grid-template-rows/,
                /prefers-reduced-motion/,
                /@font-face/,
            ],
            assets: [/inter-latin-wght-normal[^/\\]*\.woff2$/m],
        },
        excludes: {
            js: [/displayName\s*=\s*["'](?:Button|Spinner|Popover|TypographyTitle)["']/],
            css: [/--button-/, /--spinner-/, /--popover-/, /--collapse-inverted-/],
        },
    },
    {
        component: 'Popover',
        render: '<Popover open anchorElement={document.body}>IMPORT_TEST_POPOVER</Popover>',
        includes: {
            js: [/IMPORT_TEST_POPOVER/, /availableSize/],
            css: [
                /--popover-z-index/,
                /--popover-available-height/,
                /--shadow-m\s*:/,
                /box-shadow\s*:\s*var\(--popover-shadow,\s*var\(--shadow-m\)\)/,
            ],
        },
        excludes: {
            js: [/displayName\s*=\s*["'](?:Button|Spinner|TypographyText|TypographyTitle)["']/],
            css: [
                /--button-/,
                /--spinner-/,
                /--typography-/,
                /--popover-(?:background|color|inverted|border|padding)/,
                /background-color\s*:/,
                /border-radius\s*:/,
                /font-family\s*:/,
                /@font-face/,
            ],
            assets: [/\.woff2$/m],
        },
    },
    {
        component: 'Plate',
        render: '<Plate view="attention" title="IMPORT_TEST_PLATE" foldable>Details</Plate>',
        includes: {
            js: [/IMPORT_TEST_PLATE/, /TypographyText/, /IconButton/, /defaultFolded/],
            css: [
                /var\(--plate-color-attention-background\)/,
                /var\(--plate-color-attention-accent\)/,
                /var\(--plate-color-control-hover\)/,
                /var\(--plate-color-focus\)/,
                /var\(--shadow-s\)/,
                /@font-face/,
            ],
        },
        excludes: {
            js: [/displayName\s*=\s*["'](?:Select|Modal|Sidepanel)["']/],
            css: [/--select-/, /--modal-/, /--sidepanel-/],
        },
    },
    {
        component: 'Dropzone',
        render: '<Dropzone title="IMPORT_TEST_DROPZONE" accept=".txt" multiple={false} />',
        includes: {
            js: [/IMPORT_TEST_DROPZONE/, /TypographyText/, /onFiles/, /getDragError/],
            css: [
                /var\(--color-gold-200\)/,
                /var\(--border-color-subtle\)/,
                /var\(--status-color-negative-foreground\)/,
                /var\(--koslibs-on-gold-muted\)/,
                /var\(--action-color-primary\)/,
                /@font-face/,
            ],
        },
        excludes: {
            js: [
                /file-too-large/,
                /too-many-files/,
                /displayName\s*=\s*["'](?:Select|Modal|Sidepanel)["']/,
            ],
            css: [/--select-/, /--modal-/, /--sidepanel-/],
        },
    },
    {
        component: 'IconButton',
        render: '<IconButton Icon={() => null} view="status" tone="positive" title="IMPORT_TEST_ICON_BUTTON" />',
        includes: {
            js: [/IMPORT_TEST_ICON_BUTTON/, /conic-gradient/],
            css: [
                /var\(--status-color-positive-foreground\)/,
                /var\(--action-color-primary-hover\)/,
                /var\(--typography-color-attention-inverse-active\)/,
                /--spinner-animation-duration/,
                /color-mix\(/,
            ],
        },
        excludes: {
            js: [/TypographyText/],
            css: [/@font-face/],
        },
    },
    {
        component: 'Button',
        render: '<Button loading>IMPORT_TEST_BUTTON</Button>',
        includes: {
            js: [/IMPORT_TEST_BUTTON/, /conic-gradient/, /TypographyText/],
            css: [
                /var\(--action-color-primary\)/,
                /var\(--action-color-accent\)/,
                /\.koslibs-dark\s*\{/,
                /--spinner-animation-duration/,
                /--typography-font-size-18/,
                /--font-primary\s*:\s*["']Inter["']/,
                /@font-face/,
            ],
            assets: [
                /inter-latin-wght-normal[^/\\]*\.woff2$/m,
                /inter-cyrillic-wght-normal[^/\\]*\.woff2$/m,
            ],
        },
        excludes: {
            js: [/displayName\s*=\s*["']TypographyTitle["']/],
            css: [/--popover-/],
        },
    },
    {
        component: 'Spinner',
        cssImports: ['variables.css'],
        render: '<Spinner visible dataTestId="IMPORT_TEST_SPINNER" />',
        includes: {
            js: [/IMPORT_TEST_SPINNER/, /conic-gradient/],
            css: [
                /--spinner-animation-duration/,
                /--size-24\s*:\s*24px/,
                /--size-4-neg\s*:\s*-4px/,
                /--action-color-selected\s*:\s*var\(--color-gold-200\)/,
                /\.koslibs-dark/,
                /--border-radius-pill\s*:\s*99px/,
            ],
        },
        excludes: {
            js: [/displayName\s*=\s*["'](?:Button|TypographyText|TypographyTitle)["']/],
            css: [
                /--button-/,
                /--typography-(?!color-)/,
                /--popover-/,
                /--font-primary/,
                /@font-face/,
            ],
            assets: [/\.woff2$/m],
        },
    },
    {
        component: 'Typography',
        render: '<><Typography.Text color="link" interactive>IMPORT_TEST_TYPOGRAPHY</Typography.Text><Typography.Title tag="h2" color="tertiary" inverse>Heading</Typography.Title></>',
        includes: {
            js: [/IMPORT_TEST_TYPOGRAPHY/, /TypographyText/, /TypographyTitle/],
            css: [
                /--typography-font-size-13/,
                /--typography-font-size-28/,
                /--typography-bold-font-weight/,
                /\.koslibs-light\b/,
                /\.koslibs-dark\b/,
                /var\(--typography-color-link-hover\)/,
                /var\(--typography-color-link-active\)/,
                /var\(--typography-color-tertiary-inverse\)/,
                /--font-primary\s*:\s*["']Inter["']/,
                /@font-face/,
            ],
            assets: [
                /inter-latin-wght-normal[^/\\]*\.woff2$/m,
                /inter-cyrillic-wght-normal[^/\\]*\.woff2$/m,
            ],
        },
        excludes: {
            js: [/displayName\s*=\s*["'](?:Button|Spinner)["']/, /conic-gradient/],
            css: [
                /--button-/,
                /--spinner-/,
                /--popover-/,
                /--typography-(primary|inverse|secondary|positive|negative)-color\b/,
            ],
        },
    },
];
