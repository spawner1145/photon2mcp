# MCP 0.2.7：Photon 2.2.13 / LDLib2 2.2.49

2026-12-17，本项目更新到 Photon 2.2.13，并保留 LDLib2 2.2.49。Photon 2.2.13 新增 Trail 与 AraTrail 的 `maxLength`、`lengthFade`，并改进紧弯曲时的带状纹理和 AraTrail 急停、快速转向表现。该版本还新增 Photon 原生纹理库，并修复 Iris 管线重建后特效消失等问题。

MCP 通过 Photon 的注册表、默认对象序列化和 NBT schema 发现机制读取对象字段。新字段可以直接由 `photon_describe_object_type` 查询，并通过 `photon_create_object`、`photon_update_object`、`photon_batch` 的 JSON patch 或 typed SNBT 写入，不需要为每个 Photon 配置字段另加 MCP schema。纹理库由 Photon 编辑器提供，MCP 的原生编辑器动作和 Groovy/JVM API 仍可访问已安装版本的 Photon 能力。

版本约束、构建依赖、发布版本、MCP `serverInfo` 和测试启动脚本已同步为 0.2.7 / Photon 2.2.13。Photon 的 Loader 依赖仍使用 LDLib2 2.2.49，本项目不更改 Photon 或 LDLib2 原始文件。

## 验证

- `node tests/photon-2.2.13-integration.mjs` 在安装 Photon MCP 0.2.7、Photon 2.2.13、LDLib2 2.2.49 的隔离游戏实例中验证 Trail 与 AraTrail 的字段发现、编辑和 `.fxproj` 保存重开。
- `node tests/bridge-smoke.mjs` 检查 stdio bridge 初始化、工具发现和正常退出。
- `gradlew.bat build` 编译模组并运行 JUnit 测试。
- Photon 2.2.13 的项目保存兼容行为由 Photon 原生序列化处理。本项目不批量转换已有 `.fxproj`、`.fx` 或 `.fxpack`。
