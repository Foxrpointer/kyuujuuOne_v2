// 请求需要包含：
// model ""
// messages []
// tools []

// req.messages[x]
interface message {
    role: 'system' | 'user' | 'assistant'
    content: string | null
    name: string | null    // 参与者的名称
}
// req.tools[x]
interface tool {
    type: 'function'
    function: {
        name: string
        description: string
        parameters: {}
    }
}