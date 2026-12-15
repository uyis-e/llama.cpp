export const ERROR_MESSAGES = {
	HTTP: {
		ACCESS_DENIED: 'Access denied',
		GENERIC: 'Request failed',
		INTERNAL_ERROR: '服务器错误 - 请查看服务器日志',
		NOT_FOUND: '未找到',
		TEMPORARILY_UNAVAILABLE: '服务器暂时不可用'
	},
	NETWORK: {
		GENERIC: '无法连接到服务器',
		NXDOMAIN: '找不到服务器 - 请检查服务器地址',
		REFUSED: '连接被拒绝 - 服务器可能已离线',
		TIMEOUT: '请求超时',
		UNREACHABLE: '服务器未运行或无法访问'
	}
};

export const HTTP_CODE_TO_STRING: Record<string, string> = {
	401: ERROR_MESSAGES.HTTP.ACCESS_DENIED,
	403: ERROR_MESSAGES.HTTP.ACCESS_DENIED,
	500: ERROR_MESSAGES.HTTP.INTERNAL_ERROR,
	503: ERROR_MESSAGES.HTTP.TEMPORARILY_UNAVAILABLE
};
