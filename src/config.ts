import type { NapCatPluginContext, PluginConfigSchema } from 'napcat-types/napcat-onebot/network/plugin/types';
import type { PluginConfig } from './types';

/** 默认配置 - 简化版 */
export const DEFAULT_CONFIG: PluginConfig = {
    enabled: true,
    debug: false,
    
    // napcat-qqnt 插件配置 - 简化版
    napcatQQNT: {
        enabled: true,
        version: '1.0.0',
        autoUpdate: true,
    },
};

/** 构建简单的配置页面 */
export function buildConfigSchema(ctx: NapCatPluginContext): PluginConfigSchema {
    return ctx.NapCatConfig.combine(
        // 基础配置
        ctx.NapCatConfig.boolean('enabled', '启用插件', true, '是否启用此插件的功能'),
        ctx.NapCatConfig.boolean('debug', '调试模式', false, '启用后将输出详细的调试日志'),
        
        // napcat-qqnt 插件配置 - 简化版
        ctx.NapCatConfig.boolean('napcatQQNT.enabled', '启用 QQ NT 插件', true, '是否启用 QQ NT 插件功能'),
        ctx.NapCatConfig.text('napcatQQNT.version', '插件版本', '1.0.0', '当前插件版本'),
        ctx.NapCatConfig.boolean('napcatQQNT.autoUpdate', '自动更新', true, '是否自动检查更新')
    );
}