最终目标：创建一个知识图谱构建+图神经网络训练+深度学习+强化学习+迁移学习的平台
最初目标：构建一个拓扑图生成的算法程序
    - 算法模块：输入一个geo json格式网络拓扑图，使用自建知识库进行知识图谱构建；边界条件：现有硬件资源条件、技术栈复用率和软件CPU\GPU和内存占用等条件；图神经网络训练和预测，输出新的网络拓扑图
    - 可视化模块： 根据输入和输出的geo json绘制拓扑图
    -工作编排模块：将会上述模块封装为可拖拽交互、参数调整和图表渲染的工具

    使用React Flow创建一个可拖拽工作流Demo项目
    - React Flow 是一个用于构建交互式流程图和节点图的库，支持拖拽、缩放和自定义节点等功能。通过它，可以快速实现可视化工作流的生成和编辑。
    - Demo项目已创建在 `react-flow-demo` 目录下。

### `react-flow-demo` 项目说明

这是一个使用 React 和 React Flow 创建的简单的可拖拽工作流示例。

#### 如何运行

1.  进入 `react-flow-demo` 目录:
    ```bash
    cd react-flow-demo
    ```
2.  安装依赖:
    ```bash
    npm install
    ```
3.  启动开发服务器:
    ```bash
    npm start
    ```
    应用将在 `http://localhost:8899` 上运行。

### 版本控制

如何将此项目推送到远程 Git 仓库：

1.  在项目根目录 (`D:\ZhuangDayuanFiles\Architecture\TopologyResearch`) 初始化 Git 仓库:
    ```bash
    git init
    ```
2.  添加所有文件到暂存区:
    ```bash
    git add .
    ```
3.  提交代码:
    ```bash
    git commit -m "Initial commit: Create React Flow demo and project structure"
    ```
4.  将主分支重命名为 `main`:
    ```bash
    git branch -M main
    ```
5.  添加远程仓库地址:
    ```bash
    git remote add origin git@github.com:Supersource6666/platform_construction_workflow.git
    ```
6.  推送代码到远程仓库:
    ```bash
    git push -u origin main
    ```