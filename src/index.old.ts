/**
 * NapCat 插件模板 - 主入口
 *
 * 导出 PluginModule 接口定义的生命周期函数，NapCat 加载插件时会调用这些函数。
 *
 * 生命周期：
 *   plugin_init        → 插件加载时调用（必选）
 *   plugin_onmessage   → 收到事件时调用（需通过 post_type 判断事件类型）
 *   plugin_onevent     → 收到所有 OneBot 事件时调用
 *   plugin_cleanup     → 插件卸载/重载时调用
 *
 * 配置相关：
 *   plugin_config_ui          → 导出配置 Schema，用于 WebUI 自动生成配置面板
 *   plugin_get_config         → 自定义配置读取
 *   plugin_set_config         → 自定义配置保存
 *   plugin_on_config_change   → 配置变更回调
 *
 * @author Kitsuneduka Kyuujuu
 * @license MIT
 */

import type {
    PluginModule,
    PluginConfigSchema,
    PluginConfigUIController,
    NapCatPluginContext,
} from 'napcat-types/napcat-onebot/network/plugin/types';
import { EventType } from 'napcat-types/napcat-onebot/event/index';

import { buildConfigSchema } from './config';
import type { PluginConfig } from './types';
import { OB11PostSendMsg } from 'napcat-types/napcat-onebot/types/message';

// import Chat from './utils/api_chat.ts.bak'

// 入口函数 | 初始化
export const plugin_init: PluginModule['plugin_init'] = async (qqClient) => {
    qqClient.logger.log('KyuujuuOne_v2 开始初始化');
    
    // 初始化时可以做一些准备工作
    // 测试1 Pro/MiniMaxAI/MiniMax-M2.5
};

// 消息监听
export const plugin_onmessage: PluginModule['plugin_onmessage'] = async (qqClient, event) => {
    // 过滤非消息事件
    if (event.post_type !== EventType.MESSAGE) return;

    // if (event.group_id != 166437164) return

    // if (!event.message.at) return

    qqClient.logger.log(`收到来自群 ${event.group_id} 的消息`);

    const params: OB11PostSendMsg = {
        message: "test",
        message_type: event.message_type,
        // 展开运算符，如果在群里就把这个展开了，负责就是个空的{}
        ...(event.message_type === 'group' && event.group_id
            ? { group_id: String(event.group_id) }
            : {}),
        // 如果是私聊就展开，不是就{}
        ...(event.message_type === 'private' && event.user_id
            ? { user_id: String(event.user_id) }
            : {}),
    };
    // 通过 actions 调用 OneBot11 Action (需传入 adapter 和 config)
    await qqClient.actions.call('send_msg', params, qqClient.adapterName, qqClient.pluginManager.config);

    // 简单的 Ping-Pong 示例：躺着吃灰去吧！
    /*
    if (event.raw_message === 'ping') {
        qqClient.logger.log(`收到来自 ${event.user_id} 的 ping`);

        // 构造发送消息的参数
        const params: OB11PostSendMsg = {
            message: 'pong',
            message_type: event.message_type,
            // 展开运算符，如果在群里就把这个展开了，负责就是个空的{}
            ...(event.message_type === 'group' && event.group_id
                ? { group_id: String(event.group_id) }
                : {}),
            // 如果是私聊就展开，不是就{}
            ...(event.message_type === 'private' && event.user_id
                ? { user_id: String(event.user_id) }
                : {}),
        };
        // 通过 actions 调用 OneBot11 Action (需传入 adapter 和 config)
        await qqClient.actions.call('send_msg', params, qqClient.adapterName, qqClient.pluginManager.config);
    }
    */
};
