import importlib
import pkgutil
import os
import sys

def load_plugins(folder: str):
    """
    动态加载所有算法插件
    """
    registry = {}
    
    # 获取算法目录的绝对路径
    core_dir = os.path.dirname(os.path.abspath(__file__))
    project_root = os.path.dirname(core_dir)
    algorithms_path = os.path.join(project_root, folder)
    
    print(f"[Plugin Loader] 项目根目录: {project_root}")
    print(f"[Plugin Loader] 算法路径: {algorithms_path}")
    print(f"[Plugin Loader] 路径存在: {os.path.exists(algorithms_path)}")
    
    if not os.path.exists(algorithms_path):
        print(f"[Plugin Loader] 错误: 算法路径不存在 '{algorithms_path}'")
        return registry
    
    # 列出所有子目录
    try:
        subdirs = [d for d in os.listdir(algorithms_path) if os.path.isdir(os.path.join(algorithms_path, d))]
        print(f"[Plugin Loader] 找到子目录: {subdirs}")
    except Exception as e:
        print(f"[Plugin Loader] 列出子目录失败: {e}")
        return registry
    
    # 递归加载所有子目录中的模块
    for subdir in subdirs:
        subdir_path = os.path.join(algorithms_path, subdir)
        print(f"[Plugin Loader] 加载目录: {subdir}")
        
        for _, module_name, _ in pkgutil.iter_modules([subdir_path]):
            try:
                full_module_name = f"{folder}.{subdir}.{module_name}"
                print(f"[Plugin Loader] 尝试导入: {full_module_name}")
                module = importlib.import_module(full_module_name)

                if hasattr(module, "NODE_NAME") and hasattr(module, "execute"):
                    node_name = module.NODE_NAME
                    registry[node_name] = module.execute
                    print(f"[✓ Plugin] 已加载: {node_name}")
                else:
                    print(f"[Plugin Loader] 跳过 {module_name}: 缺少 NODE_NAME 或 execute")
            except Exception as e:
                print(f"[✗ Plugin Loader] 导入失败 {full_module_name}: {e}")
                import traceback
                traceback.print_exc()
    
    print(f"[Plugin Loader] 总共加载 {len(registry)} 个算法")
    return registry
