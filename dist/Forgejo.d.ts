import type { BaseHttpRequest } from './core/BaseHttpRequest';
import type { OpenAPIConfig } from './core/OpenAPI';
import { ActivitypubService } from './services/ActivitypubService';
import { AdminService } from './services/AdminService';
import { IssueService } from './services/IssueService';
import { MiscellaneousService } from './services/MiscellaneousService';
import { NotificationService } from './services/NotificationService';
import { OrganizationService } from './services/OrganizationService';
import { PackageService } from './services/PackageService';
import { RepositoryService } from './services/RepositoryService';
import { SettingsService } from './services/SettingsService';
import { UserService } from './services/UserService';
type HttpRequestConstructor = new (config: OpenAPIConfig) => BaseHttpRequest;
export declare class Forgejo {
    readonly activitypub: ActivitypubService;
    readonly admin: AdminService;
    readonly issue: IssueService;
    readonly miscellaneous: MiscellaneousService;
    readonly notification: NotificationService;
    readonly organization: OrganizationService;
    readonly package: PackageService;
    readonly repository: RepositoryService;
    readonly settings: SettingsService;
    readonly user: UserService;
    readonly request: BaseHttpRequest;
    constructor(config?: Partial<OpenAPIConfig>, HttpRequest?: HttpRequestConstructor);
}
export {};
