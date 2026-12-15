import { DEFAULT_AGENTIC_CONFIG } from './agentic.constants';
import { CLI_FLAGS } from './cli-flags.constants';
import { DEFAULT_MCP_CONFIG } from './mcp.constants';
import { SETTINGS_KEYS } from './settings-keys.constants';
import { TITLE_GENERATION } from './title-generation.constants';
import { FILE_GLOB_SEARCH_PICKERS } from './working-directory.constants';
import {
	Code,
	Database,
	Funnel,
	ListRestart,
	Monitor,
	Moon,
	PencilRuler,
	SlidersVertical,
	Sun
} from '@lucide/svelte';
import { SyncableParameterType } from '$lib/enums';
import { SettingsFieldType } from '$lib/enums/settings.enums';
import { ColorMode } from '$lib/enums/ui.enums';
import type {
	SettingsConfigValue,
	SettingsEntry,
	SettingsFieldConfig,
	SettingsSection,
	SettingsSectionEntry
} from '$lib/types';

/** Settings sections — slug is the routing identity, title is the display label. */
export const SETTINGS_SECTIONS = {
	AGENTIC: { slug: 'agentic', title: 'Agentic' },
	DEVELOPER: { slug: 'developer', title: 'Developer' },
	DISPLAY: { slug: 'display', title: 'Display' },
	GENERAL: { slug: 'general', title: 'General' },
	IMPORT_EXPORT: { slug: 'import-export', title: 'Import/Export' },
	SAMPLING_PENALTIES: { slug: 'sampling-penalties', title: 'Sampling & Penalties' },
	TOOLS: { slug: 'tools', title: 'Tools' }
} as const;

export const SETTINGS_SECTION_SLUGS = {
	AGENTIC: SETTINGS_SECTIONS.AGENTIC.slug,
	DEVELOPER: SETTINGS_SECTIONS.DEVELOPER.slug,
	DISPLAY: SETTINGS_SECTIONS.DISPLAY.slug,
	GENERAL: SETTINGS_SECTIONS.GENERAL.slug,
	IMPORT_EXPORT: SETTINGS_SECTIONS.IMPORT_EXPORT.slug,
	SAMPLING_PENALTIES: SETTINGS_SECTIONS.SAMPLING_PENALTIES.slug,
	TOOLS: SETTINGS_SECTIONS.TOOLS.slug
} as const;

export const SETTINGS_SECTION_TITLES = {
	AGENTIC: SETTINGS_SECTIONS.AGENTIC.title,
	DEVELOPER: SETTINGS_SECTIONS.DEVELOPER.title,
	DISPLAY: SETTINGS_SECTIONS.DISPLAY.title,
	GENERAL: SETTINGS_SECTIONS.GENERAL.title,
	IMPORT_EXPORT: SETTINGS_SECTIONS.IMPORT_EXPORT.title,
	SAMPLING_PENALTIES: SETTINGS_SECTIONS.SAMPLING_PENALTIES.title,
	TOOLS: SETTINGS_SECTIONS.TOOLS.title
} as const;

export const SETTINGS_REGISTRY: SettingsSectionEntry[] = [
	// General
	{
		icon: SlidersVertical,
		settings: [
			{
				defaultValue: ColorMode.SYSTEM,
				help: '选择界面配色主题：跟随系统、浅色或深色。',
				key: SETTINGS_KEYS.THEME,
				label: '主题',
				options: [
					{ icon: Monitor, label: '跟随系统', value: ColorMode.SYSTEM },
					{ icon: Sun, label: '浅色', value: ColorMode.LIGHT },
					{ icon: Moon, label: '深色', value: ColorMode.DARK }
				],
				type: SettingsFieldType.SELECT
			},
			{
				defaultValue: '',
				help: `Set the API Key if you are using <code> ${CLI_FLAGS.API_KEY} </code> option for the server.`,
				isPrivate: true,
				key: SETTINGS_KEYS.API_KEY,
				label: 'API Key',
				type: SettingsFieldType.INPUT
			},
			{
				defaultValue: '',
				help: '用于设定模型行为的初始提示词。',
				key: SETTINGS_KEYS.SYSTEM_MESSAGE,
				label: '系统提示词',
				type: SettingsFieldType.TEXTAREA
			},
			{
				defaultValue: true,
				help: '在每个对话顶部显示系统提示词。',
				key: SETTINGS_KEYS.SHOW_SYSTEM_MESSAGE,
				label: '显示系统提示词',
				standaloneField: false,
				type: SettingsFieldType.CHECKBOX
			},
			{
				defaultValue: 2500,
				help: '粘贴较长文本时会将其转换为文件。可在此设置触发转换的长度，设为 0 表示禁用。',
				key: SETTINGS_KEYS.PASTE_LONG_TEXT_TO_FILE_LEN,
				label: '粘贴长文本转文件的长度阈值',
				type: SettingsFieldType.INPUT
			},
			{
				defaultValue: true,
				help: '使用 Enter 发送消息，使用 Shift + Enter 换行。禁用后请使用 Ctrl/Cmd + Enter 发送。',
				key: SETTINGS_KEYS.SEND_ON_ENTER,
				label: '按 Enter 发送消息',
				type: SettingsFieldType.CHECKBOX
			},
			{
				defaultValue: true,
				help: '当支持音频的模型输入框为空时，自动显示麦克风按钮而不是发送按钮。',
				key: SETTINGS_KEYS.AUTO_MIC_ON_EMPTY,
				label: '输入框为空时显示麦克风按钮',
				type: SettingsFieldType.CHECKBOX
			},
			{
				defaultValue: false,
				help: '为助手消息显示“继续”按钮，包括思考型模型的消息。',
				isExperimental: true,
				key: SETTINGS_KEYS.ENABLE_CONTINUE_GENERATION,
				label: '启用“继续”按钮',
				type: SettingsFieldType.CHECKBOX
			},
			{
				defaultValue: false,
				help: '在侧边栏显示“模型发现”，以浏览并下载 Hugging Face GGUF 模型。启用时会开启 Hugging Face Hub API。仅路由器模式可用。',
				key: SETTINGS_KEYS.ENABLE_DISCOVER_MODELS,
				label: '启用模型发现',
				type: SettingsFieldType.CHECKBOX
			},
			{
				defaultValue: false,
				help: '从 Hugging Face Hub API 获取模型展示信息（头像、上下文长度、聊天模板）及“模型发现”页面内容。启用“模型发现”时此项会保持开启；也可单独开启以获取展示信息。',
				key: SETTINGS_KEYS.USE_HUGGING_FACE_HUB,
				label: '使用 Hugging Face Hub API',
				type: SettingsFieldType.CHECKBOX
			},
			{
				defaultValue: true,
				help: '选择对话标题的生成方式。使用第一条非空行会快速生成固定标题；大语言模型选项则根据首轮对话生成标题。',
				key: SETTINGS_KEYS.TITLE_GENERATION_USE_FIRST_LINE,
				label: '对话标题',
				radioOptions: [
					{
						key: SETTINGS_KEYS.TITLE_GENERATION_USE_FIRST_LINE,
						label: '使用第一条非空行作为对话标题',
						value: 'firstLine'
					},
					{
						isExperimental: true,
						key: SETTINGS_KEYS.TITLE_GENERATION_USE_LLM,
						label: '使用大语言模型生成标题',
						value: 'llm'
					}
				],
				type: SettingsFieldType.RADIO
			},
			{
				defaultValue: TITLE_GENERATION.DEFAULT_PROMPT,
				dependsOn: SETTINGS_KEYS.TITLE_GENERATION_USE_LLM,
				help: '标题生成提示词模板（可选）。使用 {{USER}} 表示用户消息，使用 {{ASSISTANT}} 表示助手消息。',
				key: SETTINGS_KEYS.TITLE_GENERATION_PROMPT,
				label: '大语言模型标题生成提示词',
				type: SettingsFieldType.TEXTAREA
			},
			{
				defaultValue: false,
				help: '与对话标题选项对应；此值会保存并同步，但没有单独的界面设置项。',
				key: SETTINGS_KEYS.TITLE_GENERATION_USE_LLM,
				label: '使用大语言模型生成标题',
				standaloneField: false,
				type: SettingsFieldType.CHECKBOX
			},
			{
				defaultValue: false,
				help: '复制带有文本附件的消息时，将附件合并为纯文本，而不使用可重新粘贴为附件的特殊格式。',
				key: SETTINGS_KEYS.COPY_TEXT_ATTACHMENTS_AS_PLAIN_TEXT,
				label: '将文本附件作为纯文本复制',
				type: SettingsFieldType.CHECKBOX
			},
			{
				defaultValue: false,
				help: '将 PDF 解析为图片而不是文本。对于不支持视觉的模型，会自动改用文本处理。',
				key: SETTINGS_KEYS.PDF_AS_IMAGE,
				label: '将 PDF 解析为图片',
				type: SettingsFieldType.CHECKBOX
			},
			{
				defaultValue: 0,
				help: '发送到服务器前会缩小超过此分辨率的图片。设为 0 可禁用。',
				key: SETTINGS_KEYS.MAX_IMAGE_RESOLUTION,
				label: '图片最大分辨率（百万像素）',
				type: SettingsFieldType.INPUT
			}
		],
		slug: SETTINGS_SECTION_SLUGS.GENERAL,
		title: SETTINGS_SECTION_TITLES.GENERAL
	},
	// Display
	{
		icon: Monitor,
		settings: [
			{
				defaultValue: true,
				help: '在每条助手消息下方显示生成统计信息（每秒令牌数、令牌数、耗时）。',
				key: SETTINGS_KEYS.SHOW_MESSAGE_STATS,
				label: '显示消息生成统计信息',
				type: SettingsFieldType.CHECKBOX
			},
			{
				defaultValue: false,
				dependsOn: SETTINGS_KEYS.SHOW_MESSAGE_STATS,
				help: '在智能体回复的每一轮下方显示统计信息（令牌数、耗时）。仅在启用“显示消息生成统计信息”时显示。',
				key: SETTINGS_KEYS.SHOW_AGENTIC_TURN_STATS,
				label: '显示每个智能体轮次的统计信息',
				type: SettingsFieldType.CHECKBOX
			},
			{
				defaultValue: true,
				help: '生成消息时默认展开思考过程。',
				key: SETTINGS_KEYS.SHOW_THOUGHT_IN_PROGRESS,
				label: '默认展开思考过程',
				type: SettingsFieldType.CHECKBOX
			},
			{
				defaultValue: true,
				help: '生成和执行工具调用时展开详情，完成后自动收起。此项与“默认展开思考过程”类似。手动展开或收起的工具调用会保留你的选择。',
				key: SETTINGS_KEYS.SHOW_TOOL_CALL_IN_PROGRESS,
				label: '生成期间展开工具调用详情',
				type: SettingsFieldType.CHECKBOX
			},
			{
				defaultValue: false,
				help: '工具调用完成后仍保持详情展开。此项优先于只在执行期间生效的“生成期间展开工具调用详情”。',
				key: SETTINGS_KEYS.ALWAYS_SHOW_TOOL_CALL_CONTENT,
				label: '始终展开工具调用内容',
				type: SettingsFieldType.CHECKBOX
			},
			{
				defaultValue: true,
				help: '在对话中使用 Markdown 格式渲染用户消息。关闭后会按原样显示消息；@ 提及标签始终会显示。',
				key: SETTINGS_KEYS.RENDER_USER_CONTENT_AS_MARKDOWN,
				label: '将用户消息渲染为 Markdown',
				type: SettingsFieldType.CHECKBOX
			},
			{
				defaultValue: true,
				help: '将思考内容渲染为格式化的 Markdown，而不是纯文本。',
				key: SETTINGS_KEYS.RENDER_THINKING_AS_MARKDOWN,
				label: '将思考内容渲染为 Markdown',
				type: SettingsFieldType.CHECKBOX
			},
			{
				defaultValue: false,
				help: '始终以完整高度显示代码块，不受高度限制影响。',
				key: SETTINGS_KEYS.FULL_HEIGHT_CODE_BLOCKS,
				label: '代码块始终显示完整高度',
				type: SettingsFieldType.CHECKBOX
			},
			{
				defaultValue: false,
				help: '消息生成期间禁用自动滚动，以便手动控制视口位置。',
				key: SETTINGS_KEYS.DISABLE_AUTO_SCROLL,
				label: '禁用自动滚动',
				type: SettingsFieldType.CHECKBOX
			},
			{
				defaultValue: false,
				help: '在桌面端始终显示侧边栏，不自动隐藏。',
				key: SETTINGS_KEYS.ALWAYS_SHOW_SIDEBAR_ON_DESKTOP,
				label: '在桌面端始终显示侧边栏',
				type: SettingsFieldType.CHECKBOX
			},
			{
				defaultValue: true,
				help: '在对话上方以浏览器标签页形式显示已打开的对话。禁用后一次只显示一个对话。',
				key: SETTINGS_KEYS.CONVERSATION_TABS,
				label: '对话标签页',
				type: SettingsFieldType.CHECKBOX
			},
			{
				defaultValue: false,
				help: '显示完整的原始模型标识符（例如 "ggml-org/GLM-4.7-Flash-GGUF:Q8_0"），而不是解析后的名称和标签。',
				key: SETTINGS_KEYS.SHOW_RAW_MODEL_NAMES,
				label: '显示原始模型名称',
				type: SettingsFieldType.CHECKBOX
			},
			{
				defaultValue: true,
				help: '在界面各处的模型名称旁显示量化标签（例如 Q8_0、Q4_K_M）。',
				key: SETTINGS_KEYS.SHOW_MODEL_QUANTIZATION,
				label: '显示模型量化信息',
				type: SettingsFieldType.CHECKBOX
			},
			{
				defaultValue: true,
				help: '在界面各处的模型名称旁显示模型标签（例如“视觉”“思考”）。',
				key: SETTINGS_KEYS.SHOW_MODEL_TAGS,
				label: '显示模型标签',
				type: SettingsFieldType.CHECKBOX
			},
			{
				defaultValue: false,
				help: '在模型选择器列表中显示模态和能力图标（视觉、音频、思考、工具）。',
				key: SETTINGS_KEYS.SHOW_MODEL_CAPABILITIES_IN_SELECTOR,
				label: '在模型选择器中显示模态和能力',
				type: SettingsFieldType.CHECKBOX
			},
			{
				defaultValue: true,
				help: '在模型选择器按钮和模型列表中，于模型名称旁显示组织名称。',
				key: SETTINGS_KEYS.SHOW_MODEL_ORG_NAME,
				label: '在模型选择器中显示组织名称',
				type: SettingsFieldType.CHECKBOX
			},
			{
				defaultValue: false,
				help: '在界面右下角显示当前构建版本。',
				key: SETTINGS_KEYS.SHOW_BUILD_VERSION,
				label: '显示构建版本信息',
				type: SettingsFieldType.CHECKBOX
			},
			{
				defaultValue: false,
				help: '在文件和文件夹的 @ 提及标签中显示完整路径，而不只显示名称。',
				key: SETTINGS_KEYS.SHOW_FULL_PATH_IN_MENTIONS,
				label: '在提及标签中显示完整路径',
				type: SettingsFieldType.CHECKBOX
			},
			{
				defaultValue: true,
				help: '在模型选择器和模型管理器中按系列分组（例如 Qwen）。关闭后会单独列出每个模型。',
				key: SETTINGS_KEYS.GROUP_MODELS_BY_FAMILY,
				label: '按系列分组模型',
				type: SettingsFieldType.CHECKBOX
			}
		],
		slug: SETTINGS_SECTION_SLUGS.DISPLAY,
		title: SETTINGS_SECTION_TITLES.DISPLAY
	},
	// MCP Servers (non-UI config object)
	{
		icon: PencilRuler,
		settings: [
			{
				defaultValue: '[]',
				help: '以 JSON 列表配置 MCP 服务器。请在 MCP 客户端设置区域使用表单编辑。',
				key: SETTINGS_KEYS.MCP_SERVERS,
				label: 'MCP 服务器',
				standaloneField: false,
				type: SettingsFieldType.INPUT
			}
		],
		slug: SETTINGS_SECTION_SLUGS.TOOLS,
		title: SETTINGS_SECTION_TITLES.TOOLS
	},
	// Tools
	{
		icon: ListRestart,
		settings: [
			{
				defaultValue: DEFAULT_AGENTIC_CONFIG.maxTurns,
				help: '停止前允许的最大工具执行轮数（用于防止无限循环）。',
				isPositiveInteger: true,
				key: SETTINGS_KEYS.AGENTIC_MAX_TURNS,
				label: '智能体轮数',
				type: SettingsFieldType.INPUT
			},
			{
				defaultValue: DEFAULT_MCP_CONFIG.requestTimeoutSeconds,
				help: '单次 MCP 工具调用的超时时间。',
				isPositiveInteger: true,
				key: SETTINGS_KEYS.MCP_REQUEST_TIMEOUT_SECONDS,
				label: 'MCP 请求超时（秒）',
				type: SettingsFieldType.INPUT
			},
			{
				defaultValue: FILE_GLOB_SEARCH_PICKERS.DEFAULT_SEARCH_DEPTH,
				help: '@ 提及文件搜索会向工作目录下方递归的层级数。数值越大越容易找到深层文件，但在大型目录中耗时更久。',
				isPositiveInteger: true,
				key: SETTINGS_KEYS.MENTION_SEARCH_MAX_DEPTH,
				label: '提及搜索深度',
				max: FILE_GLOB_SEARCH_PICKERS.MAX_SEARCH_DEPTH,
				min: 1,
				placeholder: `${FILE_GLOB_SEARCH_PICKERS.DEFAULT_SEARCH_DEPTH}`,
				type: SettingsFieldType.INPUT
			}
		],
		slug: SETTINGS_SECTION_SLUGS.AGENTIC,
		title: SETTINGS_SECTION_TITLES.AGENTIC
	},
	// Import/Export
	{
		icon: Database,
		settings: [],
		slug: SETTINGS_SECTION_SLUGS.IMPORT_EXPORT,
		title: SETTINGS_SECTION_TITLES.IMPORT_EXPORT
	},
	// Sampling
	{
		icon: Funnel,
		settings: [
			{
				defaultValue: undefined,
				help: '通过调整输出令牌的概率分布控制文本生成的随机性。数值越高越随机，越低越集中。',
				key: SETTINGS_KEYS.TEMPERATURE,
				label: '温度',
				sync: {
					paramType: SyncableParameterType.NUMBER,
					serverKey: SETTINGS_KEYS.TEMPERATURE
				},
				type: SettingsFieldType.INPUT
			},
			{
				defaultValue: undefined,
				help: '温度采样器的附加参数。此值会增加动态温度范围，动态温度会根据令牌熵调整概率。',
				key: SETTINGS_KEYS.DYNATEMP_RANGE,
				label: '动态温度范围',
				sync: {
					paramType: SyncableParameterType.NUMBER,
					serverKey: SETTINGS_KEYS.DYNATEMP_RANGE
				},
				type: SettingsFieldType.INPUT
			},
			{
				defaultValue: undefined,
				help: '温度采样器的附加参数。根据概率最高的令牌平滑概率重新分配。',
				key: SETTINGS_KEYS.DYNATEMP_EXPONENT,
				label: '动态温度指数',
				sync: {
					paramType: SyncableParameterType.NUMBER,
					serverKey: SETTINGS_KEYS.DYNATEMP_EXPONENT
				},
				type: SettingsFieldType.INPUT
			},
			{
				defaultValue: undefined,
				help: '仅保留概率最高的 k 个令牌。',
				key: SETTINGS_KEYS.TOP_K,
				label: 'Top K',
				sync: { paramType: SyncableParameterType.NUMBER, serverKey: SETTINGS_KEYS.TOP_K },
				type: SettingsFieldType.INPUT
			},
			{
				defaultValue: undefined,
				help: '仅保留累计概率达到 p 的令牌。',
				key: SETTINGS_KEYS.TOP_P,
				label: 'Top P',
				sync: { paramType: SyncableParameterType.NUMBER, serverKey: SETTINGS_KEYS.TOP_P },
				type: SettingsFieldType.INPUT
			},
			{
				defaultValue: undefined,
				help: '根据令牌相对于最高概率令牌的最低概率阈值筛选令牌。',
				key: SETTINGS_KEYS.MIN_P,
				label: 'Min P',
				sync: { paramType: SyncableParameterType.NUMBER, serverKey: SETTINGS_KEYS.MIN_P },
				type: SettingsFieldType.INPUT
			},
			{
				defaultValue: undefined,
				help: 'XTC 采样器会移除高概率令牌；此参数控制触发移除的概率。设为 0 可禁用 XTC。',
				key: SETTINGS_KEYS.XTC_PROBABILITY,
				label: 'XTC 概率',
				sync: {
					paramType: SyncableParameterType.NUMBER,
					serverKey: SETTINGS_KEYS.XTC_PROBABILITY
				},
				type: SettingsFieldType.INPUT
			},
			{
				defaultValue: undefined,
				help: 'XTC 采样器会移除高概率令牌；此参数设定触发移除所需的令牌概率。',
				key: SETTINGS_KEYS.XTC_THRESHOLD,
				label: 'XTC 阈值',
				sync: {
					paramType: SyncableParameterType.NUMBER,
					serverKey: SETTINGS_KEYS.XTC_THRESHOLD
				},
				type: SettingsFieldType.INPUT
			},
			{
				defaultValue: undefined,
				help: '根据对数概率与熵的差值对令牌排序并筛选。',
				key: SETTINGS_KEYS.TYP_P,
				label: '典型采样概率',
				sync: { paramType: SyncableParameterType.NUMBER, serverKey: SETTINGS_KEYS.TYP_P },
				type: SettingsFieldType.INPUT
			},
			{
				defaultValue: undefined,
				help: '每次输出的最大令牌数。设为 -1 表示不限制。',
				key: SETTINGS_KEYS.MAX_TOKENS,
				label: '最大令牌数',
				sync: {
					paramType: SyncableParameterType.NUMBER,
					serverKey: SETTINGS_KEYS.MAX_TOKENS
				},
				type: SettingsFieldType.INPUT
			},
			{
				defaultValue: '',
				help: '采样器的应用顺序。默认值为 "top_k;typ_p;top_p;min_p;temperature"：top_k -> typ_p -> top_p -> min_p -> temperature。',
				key: SETTINGS_KEYS.SAMPLERS,
				label: '采样器',
				sync: { paramType: SyncableParameterType.STRING, serverKey: SETTINGS_KEYS.SAMPLERS },
				type: SettingsFieldType.INPUT
			},
			{
				defaultValue: false,
				help: '启用基于后端的采样器。开启后，受支持的采样器会在加速器后端运行，以提高采样速度。',
				key: SETTINGS_KEYS.BACKEND_SAMPLING,
				label: '后端采样',
				type: SettingsFieldType.CHECKBOX
			},
			{
				defaultValue: undefined,
				help: '用于重复惩罚的最近 n 个令牌数。',
				key: SETTINGS_KEYS.REPEAT_LAST_N,
				label: '重复惩罚最近 N 个令牌',
				sync: {
					paramType: SyncableParameterType.NUMBER,
					serverKey: SETTINGS_KEYS.REPEAT_LAST_N
				},
				type: SettingsFieldType.INPUT
			},
			{
				defaultValue: undefined,
				help: '控制生成文本中令牌序列的重复程度。',
				key: SETTINGS_KEYS.REPEAT_PENALTY,
				label: '重复惩罚',
				sync: {
					paramType: SyncableParameterType.NUMBER,
					serverKey: SETTINGS_KEYS.REPEAT_PENALTY
				},
				type: SettingsFieldType.INPUT
			},
			{
				defaultValue: undefined,
				help: '根据令牌是否已出现在输出中进行筛选。',
				key: SETTINGS_KEYS.PRESENCE_PENALTY,
				label: '存在惩罚',
				sync: {
					paramType: SyncableParameterType.NUMBER,
					serverKey: SETTINGS_KEYS.PRESENCE_PENALTY
				},
				type: SettingsFieldType.INPUT
			},
			{
				defaultValue: undefined,
				help: '根据令牌在输出中出现的频率进行筛选。',
				key: SETTINGS_KEYS.FREQUENCY_PENALTY,
				label: '频率惩罚',
				sync: {
					paramType: SyncableParameterType.NUMBER,
					serverKey: SETTINGS_KEYS.FREQUENCY_PENALTY
				},
				type: SettingsFieldType.INPUT
			},
			{
				defaultValue: undefined,
				help: 'DRY 采样可减少生成文本中的重复，即使上下文很长也有效。此参数设置 DRY 采样倍数。',
				key: SETTINGS_KEYS.DRY_MULTIPLIER,
				label: 'DRY 倍数',
				sync: {
					paramType: SyncableParameterType.NUMBER,
					serverKey: SETTINGS_KEYS.DRY_MULTIPLIER
				},
				type: SettingsFieldType.INPUT
			},
			{
				defaultValue: undefined,
				help: 'DRY 采样可减少生成文本中的重复，即使上下文很长也有效。此参数设置 DRY 采样基数。',
				key: SETTINGS_KEYS.DRY_BASE,
				label: 'DRY 基数',
				sync: { paramType: SyncableParameterType.NUMBER, serverKey: SETTINGS_KEYS.DRY_BASE },
				type: SettingsFieldType.INPUT
			},
			{
				defaultValue: undefined,
				help: 'DRY 采样可减少生成文本中的重复，即使上下文很长也有效。此参数设置 DRY 采样允许的长度。',
				key: SETTINGS_KEYS.DRY_ALLOWED_LENGTH,
				label: 'DRY 允许长度',
				sync: {
					paramType: SyncableParameterType.NUMBER,
					serverKey: SETTINGS_KEYS.DRY_ALLOWED_LENGTH
				},
				type: SettingsFieldType.INPUT
			},
			{
				defaultValue: undefined,
				help: 'DRY 采样可减少生成文本中的重复，即使上下文很长也有效。此参数设置最近 n 个令牌的 DRY 惩罚。',
				key: SETTINGS_KEYS.DRY_PENALTY_LAST_N,
				label: 'DRY 惩罚最近 N 个令牌',
				sync: {
					paramType: SyncableParameterType.NUMBER,
					serverKey: SETTINGS_KEYS.DRY_PENALTY_LAST_N
				},
				type: SettingsFieldType.INPUT
			}
		],
		slug: SETTINGS_SECTION_SLUGS.SAMPLING_PENALTIES,
		title: SETTINGS_SECTION_TITLES.SAMPLING_PENALTIES
	},
	// Developer
	{
		icon: Code,
		settings: [
			{
				defaultValue: false,
				help: '每次回复后重新提交对话以预填充服务器 KV 缓存。阅读回复时提示词已完成编码，因此下一轮响应会更快。',
				key: SETTINGS_KEYS.PRE_ENCODE_CONVERSATION,
				label: '回复后预填充 KV 缓存',
				type: SettingsFieldType.CHECKBOX
			},
			{
				defaultValue: false,
				help: '发送 reasoning_format=none，让服务器以内联形式返回思考令牌，而不是将其提取到单独字段中。',
				key: SETTINGS_KEYS.DISABLE_REASONING_PARSING,
				label: '禁用思考内容解析',
				type: SettingsFieldType.CHECKBOX
			},
			{
				defaultValue: false,
				help: '发送前移除先前消息中的思考内容。关闭后，思考内容会通过 reasoning_content 字段发回，让模型在多轮对话中看到自己的推理过程。',
				key: SETTINGS_KEYS.EXCLUDE_REASONING_FROM_CONTEXT,
				label: '从上下文中排除思考内容',
				type: SettingsFieldType.CHECKBOX
			},
			{
				defaultValue: false,
				help: '显示切换按钮，以纯文本而非 Markdown 格式显示消息。',
				key: SETTINGS_KEYS.SHOW_RAW_OUTPUT_SWITCH,
				label: '启用原始输出切换',
				type: SettingsFieldType.CHECKBOX
			},
			{
				defaultValue: false,
				help: '向模型提供 run_javascript 工具。代码会在沙盒 iframe 的 Web Worker 中运行，使用不透明源，与 Web 界面及其 API 隔离，并受强制超时限制。',
				key: SETTINGS_KEYS.JS_SANDBOX_ENABLED,
				label: 'JavaScript 沙盒工具',
				type: SettingsFieldType.CHECKBOX
			},
			{
				defaultValue: false,
				dependsOn: SETTINGS_KEYS.JS_SANDBOX_ENABLED,
				help: '在沙盒中预加载 nerdamer 以执行符号计算，包括化简、求导、积分和求解等。需要启用“JavaScript 沙盒工具”。',
				key: SETTINGS_KEYS.SYMBOLIC_MATH_ENABLED,
				label: '符号数学（nerdamer）',
				type: SettingsFieldType.CHECKBOX
			},
			{
				defaultValue: '',
				help: '发送到 API 的自定义 JSON 参数，必须符合 JSON 格式。',
				key: SETTINGS_KEYS.CUSTOM_JSON,
				label: '自定义 JSON',
				type: SettingsFieldType.TEXTAREA
			},
			{
				defaultValue: '',
				help: '运行时注入页面的 CSS。可在此设置，也可通过服务器端的 --ui-config customCss 字段提供。',
				key: SETTINGS_KEYS.CUSTOM_CSS,
				label: '自定义 CSS',
				type: SettingsFieldType.TEXTAREA
			}
		],
		slug: SETTINGS_SECTION_SLUGS.DEVELOPER,
		title: SETTINGS_SECTION_TITLES.DEVELOPER
	}
];

function getAllSettings(): SettingsEntry[] {
	const result: SettingsEntry[] = [];

	for (const section of SETTINGS_REGISTRY) {
		result.push(...section.settings);
	}

	return result;
}

/** Flat config object stored in localStorage. */
export const SETTING_CONFIG_DEFAULT: Record<string, SettingsConfigValue> = Object.fromEntries(
	getAllSettings().map((s) => [s.key, s.defaultValue])
) as Record<string, SettingsConfigValue>;

/** Help text for every setting (including non-UI). */
export const SETTING_CONFIG_INFO: Record<string, string> = Object.fromEntries(
	getAllSettings().map((s) => [s.key, s.help])
) as Record<string, string>;

/** Sidebar sections + field configs (as consumed by UI). */
function toSettingsSection(section: SettingsSectionEntry): SettingsSection {
	return {
		fields: section.settings
			.filter((s) => s.standaloneField !== false)
			.map((s) => ({
				dependsOn: s.dependsOn,
				help: s.help,
				isExperimental: s.isExperimental,
				isPositiveInteger: s.isPositiveInteger,
				isPrivate: s.isPrivate,
				key: s.key,
				label: s.label,
				max: s.max,
				min: s.min,
				options: s.options as SettingsFieldConfig['options'],
				placeholder: s.placeholder,
				radioOptions: s.radioOptions,
				type: s.type
			})),
		icon: section.icon,
		slug: section.slug,
		title: section.title
	};
}

/** Sidebar sections in custom display order (the registry array order). */
export const SETTINGS_CHAT_SECTIONS: SettingsSection[] = SETTINGS_REGISTRY.map(toSettingsSection);

/** INPUT-type settings whose value is a number. */
export const NUMERIC_FIELDS = getAllSettings()
	.filter((s) => s.type === SettingsFieldType.INPUT && typeof s.defaultValue !== 'string')
	.map((s) => s.key) as readonly string[];

/** Numeric fields clamped to >= 1 and rounded. */
export const POSITIVE_INTEGER_FIELDS = getAllSettings()
	.filter((s) => s.isPositiveInteger)
	.map((s) => s.key) as readonly string[];
