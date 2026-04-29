// ... existing code ...

export interface PluginConfig {
    /** 全局开关：是否启用插件功能 */
    enabled: boolean;
    /** 调试模式：启用后输出详细日志 */
    debug: boolean;
    
    /** napcat-qqnt 插件基本配置 */
    napcatQQNT: {
        /** 是否启用 QQ NT 插件功能 */
        enabled: boolean;
        /** 插件版本 */
        version: string;
        /** 自动更新 */
        autoUpdate: boolean;
    };
    
    // 移除所有不必要的配置
}

// 移除 GroupConfig 中的复杂字段（如果不需要）
export interface GroupConfig {
    /** 是否启用此群的功能 */
    enabled?: boolean;
}