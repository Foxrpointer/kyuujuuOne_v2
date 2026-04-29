/**
 * 插件配置模块
 * 定义默认配置值和 WebUI 配置 Schema
 */

import type { NapCatPluginContext, PluginConfigSchema } from 'napcat-types/napcat-onebot/network/plugin/types';
import type { PluginConfig } from './types';

/** 默认配置 */
export const DEFAULT_CONFIG: PluginConfig = {
    enabled: true,
    debug: false,
    commandPrefix: '#cmd',
    cooldownSeconds: 60,
    groupConfigs: {},
    
    // napcat-qqnt 插件配置
    napcatQQNT: {
        enabled: true,
        version: '1.0.0',
        autoUpdate: true,
        installPath: '',
        enabledFeatures: ['message-forward', 'auto-reply', 'event-log'],
        advanced: {
            debugMode: false,
            logLevel: 'info',
            cacheSize: 1000,
        },
    },
    
    // 插件管理页面配置
    management: {
        showAdvanced: false,
        refreshInterval: 30,
        maxLogs: 100,
    },
};

export function buildConfigSchema(ctx: NapCatPluginContext): PluginConfigSchema {
    return ctx.NapCatConfig.combine(
        // 插件信息头部
        ctx.NapCatConfig.html(`
            <div style="padding: 16px; background: #FB7299; border-radius: 12px; margin-bottom: 20px; color: white;">
                <h3 style="margin: 0 0 6px 0; font-size: 18px; font-weight: 600;">KyuujuuOne_v2 插件</h3>
                <p style="margin: 0; font-size: 13px; opacity: 0.85;">NapCat QQ NT 插件管理与配置</p>
            </div>
        `),
        // 全局开关
        ctx.NapCatConfig.boolean('enabled', '启用插件', true, '是否启用此插件的功能'),
        // 调试模式
        ctx.NapCatConfig.boolean('debug', '调试模式', false, '启用后将输出详细的调试日志'),
        // 命令前缀
        ctx.NapCatConfig.text('commandPrefix', '命令前缀', '#cmd', '触发命令的前缀，默认为 #cmd'),
        // 冷却时间
        ctx.NapCatConfig.number('cooldownSeconds', '冷却时间（秒）', 60, '同一命令请求冷却时间，0 表示不限制'),
        
        // napcat-qqnt 插件管理部分
        ctx.NapCatConfig.html(`
            <div style="padding: 16px; background: #3498db; border-radius: 12px; margin: 20px 0; color: white;">
                <h3 style="margin: 0 0 10px 0; font-size: 18px; font-weight: 600;">NapCat QQ NT 插件管理</h3>
                <p style="margin: 0; font-size: 13px; opacity: 0.85;">配置和管理 QQ NT 相关功能和设置</p>
            </div>
        `),
        
        ctx.NapCatConfig.boolean('napcatQQNT.enabled', '启用 QQ NT 插件', true, '启用或禁用 QQ NT 插件功能'),
        ctx.NapCatConfig.text('napcatQQNT.version', '插件版本', '1.0.0', '当前使用的 QQ NT 插件版本'),
        ctx.NapCatConfig.boolean('napcatQQNT.autoUpdate', '自动更新', true, '自动检测并更新 QQ NT 插件'),
        ctx.NapCatConfig.text('napcatQQNT.installPath', '安装路径', '', 'QQ NT 插件的安装路径，留空使用默认路径'),
        
        ctx.NapCatConfig.multiSelect(
            'napcatQQNT.enabledFeatures',
            '启用的功能',
            [
                { label: '消息转发', value: 'message-forward' },
                { label: '自动回复', value: 'auto-reply' },
                { label: '事件日志', value: 'event-log' },
                { label: '多账号管理', value: 'multi-account' },
                { label: '数据统计', value: 'statistics' },
                { label: '安全检查', value: 'security-check' }
            ],
            ['message-forward', 'auto-reply', 'event-log'],
            '选择要启用的 QQ NT 插件功能'
        ),
        
        // 高级设置
        ctx.NapCatConfig.html(`
            <div style="padding: 12px; background: #f8f9fa; border-radius: 8px; margin: 20px 0; border-left: 4px solid #9b59b6;">
                <h4 style="margin: 0 0 8px 0; font-size: 16px; color: #9b59b6; font-weight: 600;">高级设置</h4>
                <p style="margin: 0; font-size: 12px; color: #666;">调整 QQ NT 插件的高级配置选项</p>
            </div>
        `),
        
        ctx.NapCatConfig.boolean('napcatQQNT.advanced.debugMode', '调试模式', false, '启用 QQ NT 插件的调试输出'),
        ctx.NapCatConfig.select(
            'napcatQQNT.advanced.logLevel',
            '日志级别',
            [
                { label: '详细 (Verbose)', value: 'verbose' },
                { label: '信息 (Info)', value: 'info' },
                { label: '警告 (Warning)', value: 'warning' },
                { label: '错误 (Error)', value: 'error' }
            ],
            'info',
            '设置 QQ NT 插件的日志输出级别'
        ),
        ctx.NapCatConfig.number('napcatQQNT.advanced.cacheSize', '缓存大小', 1000, 'QQ NT 插件事件缓存大小 (1-10000)', true),
        
        // 管理页面配置
        ctx.NapCatConfig.html(`
            <div style="padding: 16px; background: #2ecc71; border-radius: 12px; margin: 20px 0; color: white;">
                <h3 style="margin: 0 0 10px 0; font-size: 18px; font-weight: 600;">管理页面设置</h3>
                <p style="margin: 0; font-size: 13px; opacity: 0.85;">配置插件管理页面的行为</p>
            </div>
        `),
        
        ctx.NapCatConfig.boolean('management.showAdvanced', '显示高级选项', false, '在管理页面中显示高级配置选项'),
        ctx.NapCatConfig.number('management.refreshInterval', '刷新间隔 (秒)', 30, '管理页面自动刷新数据的时间间隔 (5-300)', true),
        ctx.NapCatConfig.number('management.maxLogs', '最大日志数量', 100, '在管理页面中显示的最大日志条目数 (10-1000)', true),
        
        // 动作按钮
        ctx.NapCatConfig.html(`
            <div style="margin-top: 20px; padding-top: 20px; border-top: 1px solid #eee;">
                <div style="display: flex; gap: 10px; margin-bottom: 10px;">
                    <button type="button" class="napcat-btn napcat-btn-primary" onclick="handleTestConnection()" style="padding: 8px 16px; border-radius: 6px; background: #3498db; color: white; border: none; cursor: pointer;">
                        <span style="margin-right: 5px;">🔗</span>测试连接
                    </button>
                    <button type="button" class="napcat-btn napcat-btn-secondary" onclick="handleRefreshStatus()" style="padding: 8px 16px; border-radius: 6px; background: #95a5a6; color: white; border: none; cursor: pointer;">
                        <span style="margin-right: 5px;">🔄</span>刷新状态
                    </button>
                    <button type="button" class="napcat-btn napcat-btn-success" onclick="handleClearCache()" style="padding: 8px 16px; border-radius: 6px; background: #2ecc71; color: white; border= none; cursor: pointer;">
                        <span style="margin-right: 5px;">🗑️</span>清除缓存
                    </button>
                </div>
                <div style="font-size: 12px; color: #666;">
                    <p style="margin: 5px 0;">使用这些按钮可以快速执行管理操作。JavaScript 函数需要在插件代码中实现。</p>
                </div>
            </div>
            
            <script>
            function handleTestConnection() {
                alert('测试连接功能需要在插件代码中实现');
            }
            function handleRefreshStatus() {
                alert('刷新状态功能需要在插件代码中实现');
            }
            function handleClearCache() {
                alert('清除缓存功能需要在插件代码中实现');
            }
            </script>
        `)
    );
}
