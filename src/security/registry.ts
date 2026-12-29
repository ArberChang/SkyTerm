/**
 * 安全管控登记：服务器/账号登记与权限校验。
 *
 * - 服务器登记条目来自插件配置（Config.servers）。
 * - 账号权限绑定角色（只读/操作/管理），在线模式下校验。
 * - 首次连接需授权确认（由客户端弹确认，宿主侧记录授权）。
 */

import type { ServerProfile } from '../types.ts'

export type AccountRole = 'readonly' | 'operator' | 'admin'

export interface AccountGrant {
  readonly account: string
  readonly role: AccountRole
  readonly serverIds: readonly string[] // 空数组 = 全部
}

/** 已授权的连接（内存态，宿主生命周期内有效）。 */
export class ConnectionRegistry {
  private readonly authorized = new Map<string, AccountGrant>()
  private readonly firstConnects = new Set<string>()

  /** 已登记的授权数量（为 0 时表示尚未启用权限名单）。 */
  get size(): number {
    return this.authorized.size
  }

  /** 登记账号授权。 */
  register(grant: AccountGrant): void {
    this.authorized.set(grant.account, grant)
  }

  /** 查询账号角色；未登记返回 undefined。 */
  roleOf(account: string): AccountRole | undefined {
    return this.authorized.get(account)?.role
  }

  /** 是否允许该账号连接指定服务器。 */
  canConnect(account: string, serverId: string): boolean {
    const grant = this.authorized.get(account)
    if (!grant) return false
    return grant.serverIds.length === 0 || grant.serverIds.includes(serverId)
  }

  /** 首次连接标记：返回 true 表示这是首次（需客户端弹确认）。 */
  markFirstConnect(key: string): boolean {
    if (this.firstConnects.has(key)) return false
    this.firstConnects.add(key)
    return true
  }

  /** 是否允许执行危险指令（仅 admin 角色）。 */
  canRunDangerous(account: string): boolean {
    return this.roleOf(account) === 'admin'
  }
}

/** 从配置解析服务器登记。 */
export function resolveServer(servers: readonly ServerProfile[], serverId: string): ServerProfile | undefined {
  return servers.find((s) => s.id === serverId)
}
