最终目标：创建一个知识图谱构建+图神经网络训练+深度学习+强化学习+迁移学习的平台
最初目标：构建一个拓扑图生成的算法程序
    - 算法模块：输入一个geo json格式网络拓扑图，使用自建知识库进行知识图谱构建；边界条件：现有硬件资源条件、技术栈复用率和软件CPU\GPU和内存占用等条件；图神经网络训练和预测，输出新的网络拓扑图
    - 可视化模块： 根据输入和输出的geo json绘制拓扑图
    -工作编排模块：将会上述模块封装为可拖拽交互、参数调整和图表渲染的工具

    使用React Flow创建一个可拖拽工作流Demo项目
    - React Flow 是一个用于构建交互式流程图和节点图的库，支持拖拽、缩放和自定义节点等功能。通过它，可以快速实现可视化工作流的生成和编辑。
    - Demo项目已创建在 `function_flow` 目录下。

### `function_flow` 项目说明

这是一个使用 React 和 React Flow 创建的简单的可拖拽工作流示例。

#### 如何运行

1.  进入 `function_flow` 目录:
    ```bash
    cd function_flow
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

### 分支开发

如何拉取远程 `er_he_yi` 分支并合并到当前分支进行继续开发。

#### 方案一：合并到当前分支

如果你想将 `er_he_yi` 分支的更改合并到你当前的本地分支（例如 `main`）：

1.  获取远程仓库的最新分支和提交信息：
    ```bash
    git fetch origin
    ```
2.  将远程 `er_he_yi` 分支合并到当前分支：
    ```bash
    git merge origin/er_he_yi
    ```
    如果出现合并冲突，你需要手动解决冲突，然后再次提交。

#### 方案二：在 `er_he_yi` 分支上继续开发

如果你想直接切换到 `er_he_yi` 分支上工作：

1.  获取远程仓库的最新分支和提交信息：
    ```bash
    git fetch origin
    ```
2.  切换到 `er_he_yi` 分支。如果本地不存在该分支，Git会自动创建并使其跟踪远程的 `origin/er_he_yi` 分支：
    ```bash
    git checkout er_he_yi
    ```

### 项目管理

#### 移除Demo项目

如果你需要移除 `react-flow-demo` 目录，可以在 `D:\ZhuangDayuanFiles\Architecture\TopologyResearch` 路径下执行以下命令。

**注意：此操作会永久删除该目录及其所有内容，请谨慎操作。**

在 Windows PowerShell 中:

```powershell
Remove-Item -Recurse -Force .\react-flow-demo
```

或者在 Windows 命令提示符 (CMD) 中:

```cmd
rmdir /s /q react-flow-demo
```