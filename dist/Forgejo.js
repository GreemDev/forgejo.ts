"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Forgejo = void 0;
const FetchHttpRequest_1 = require("./core/FetchHttpRequest");
const ActivitypubService_1 = require("./services/ActivitypubService");
const AdminService_1 = require("./services/AdminService");
const IssueService_1 = require("./services/IssueService");
const MiscellaneousService_1 = require("./services/MiscellaneousService");
const NotificationService_1 = require("./services/NotificationService");
const OrganizationService_1 = require("./services/OrganizationService");
const PackageService_1 = require("./services/PackageService");
const RepositoryService_1 = require("./services/RepositoryService");
const SettingsService_1 = require("./services/SettingsService");
const UserService_1 = require("./services/UserService");
class Forgejo {
    constructor(config, HttpRequest = FetchHttpRequest_1.FetchHttpRequest) {
        var _a, _b, _c, _d;
        this.request = new HttpRequest({
            BASE: (_a = config === null || config === void 0 ? void 0 : config.BASE) !== null && _a !== void 0 ? _a : '/api/v1',
            VERSION: (_b = config === null || config === void 0 ? void 0 : config.VERSION) !== null && _b !== void 0 ? _b : '14.0.0-155-f6480949+gitea-1.22.0',
            WITH_CREDENTIALS: (_c = config === null || config === void 0 ? void 0 : config.WITH_CREDENTIALS) !== null && _c !== void 0 ? _c : false,
            CREDENTIALS: (_d = config === null || config === void 0 ? void 0 : config.CREDENTIALS) !== null && _d !== void 0 ? _d : 'include',
            TOKEN: config === null || config === void 0 ? void 0 : config.TOKEN,
            USERNAME: config === null || config === void 0 ? void 0 : config.USERNAME,
            PASSWORD: config === null || config === void 0 ? void 0 : config.PASSWORD,
            HEADERS: config === null || config === void 0 ? void 0 : config.HEADERS,
            ENCODE_PATH: config === null || config === void 0 ? void 0 : config.ENCODE_PATH,
        });
        this.activitypub = new ActivitypubService_1.ActivitypubService(this.request);
        this.admin = new AdminService_1.AdminService(this.request);
        this.issue = new IssueService_1.IssueService(this.request);
        this.miscellaneous = new MiscellaneousService_1.MiscellaneousService(this.request);
        this.notification = new NotificationService_1.NotificationService(this.request);
        this.organization = new OrganizationService_1.OrganizationService(this.request);
        this.package = new PackageService_1.PackageService(this.request);
        this.repository = new RepositoryService_1.RepositoryService(this.request);
        this.settings = new SettingsService_1.SettingsService(this.request);
        this.user = new UserService_1.UserService(this.request);
    }
}
exports.Forgejo = Forgejo;
