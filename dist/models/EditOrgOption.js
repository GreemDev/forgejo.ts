"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EditOrgOption = void 0;
var EditOrgOption;
(function (EditOrgOption) {
    /**
     * possible values are `public`, `limited` or `private`
     */
    let visibility;
    (function (visibility) {
        visibility["PUBLIC"] = "public";
        visibility["LIMITED"] = "limited";
        visibility["PRIVATE"] = "private";
    })(visibility = EditOrgOption.visibility || (EditOrgOption.visibility = {}));
})(EditOrgOption || (exports.EditOrgOption = EditOrgOption = {}));
