"use strict";
/**
 * Functions for interacting with courses
 * @namespace api.course
 */
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// Import shared classes
var caccl_error_1 = __importDefault(require("caccl-error"));
var ErrorCode_1 = __importDefault(require("../../shared/types/ErrorCode"));
var EndpointCategory_1 = __importDefault(require("../../shared/EndpointCategory"));
var DateHandling_1 = require("./types/DateHandling");
// Import shared helpers
var utils_1 = __importDefault(require("../../shared/helpers/utils"));
// Import shared constants
var API_PREFIX_1 = __importDefault(require("../../shared/constants/API_PREFIX"));
// Import subcategories
var ECatAnalytics_1 = __importDefault(require("./ECatAnalytics"));
var ECatAnnouncement_1 = __importDefault(require("./ECatAnnouncement"));
var ECatApp_1 = __importDefault(require("./ECatApp"));
var ECatAssignment_1 = __importDefault(require("./ECatAssignment"));
var ECatAssignmentGroup_1 = __importDefault(require("./ECatAssignmentGroup"));
var ECatDiscussionTopic_1 = __importDefault(require("./ECatDiscussionTopic"));
var ECatFile_1 = __importDefault(require("./ECatFile"));
var ECatFolder_1 = __importDefault(require("./ECatFolder"));
var ECatGradebookColumn_1 = __importDefault(require("./ECatGradebookColumn"));
var ECatGroup_1 = __importDefault(require("./ECatGroup"));
var ECatGroupSet_1 = __importDefault(require("./ECatGroupSet"));
var ECatModule_1 = __importDefault(require("./ECatModule"));
var ECatNavMenuItem_1 = __importDefault(require("./ECatNavMenuItem"));
var ECatPage_1 = __importDefault(require("./ECatPage"));
var ECatQuiz_1 = __importDefault(require("./ECatQuiz"));
var ECatRubric_1 = __importDefault(require("./ECatRubric"));
var ECatSection_1 = __importDefault(require("./ECatSection"));
/*------------------------------------------------------------------------*/
/*                            Endpoint Category                           */
/*------------------------------------------------------------------------*/
// Endpoint category
var ECatCourse = /** @class */ (function (_super) {
    __extends(ECatCourse, _super);
    /**
     * Initialize endpoint category
     * @param initPack package of info for initializing the endpoint category
     */
    function ECatCourse(initPack) {
        var _this = _super.call(this, initPack) || this;
        // Initialize subcategories
        _this.analytics = new ECatAnalytics_1.default(initPack);
        _this.announcement = new ECatAnnouncement_1.default(initPack);
        _this.app = new ECatApp_1.default(initPack);
        _this.assignment = new ECatAssignment_1.default(initPack);
        _this.assignmentGroup = new ECatAssignmentGroup_1.default(initPack);
        _this.discussionTopic = new ECatDiscussionTopic_1.default(initPack);
        _this.file = new ECatFile_1.default(initPack);
        _this.folder = new ECatFolder_1.default(initPack);
        _this.gradebookColumn = new ECatGradebookColumn_1.default(initPack);
        _this.group = new ECatGroup_1.default(initPack);
        _this.groupSet = new ECatGroupSet_1.default(initPack);
        _this.module = new ECatModule_1.default(initPack);
        _this.navMenuItem = new ECatNavMenuItem_1.default(initPack);
        _this.page = new ECatPage_1.default(initPack);
        _this.quiz = new ECatQuiz_1.default(initPack);
        _this.rubric = new ECatRubric_1.default(initPack);
        _this.section = new ECatSection_1.default(initPack);
        return _this;
    }
    /*------------------------------------------------------------------------*/
    /*                                 Course                                 */
    /*------------------------------------------------------------------------*/
    /**
     * Gets info on a specific course
     * @author Gabe Abrams
     * @method get
     * @memberof api.course
     * @instance
     * @async
     * @param {object} [opts] object containing all arguments
     * @param {number} [opts.courseId=default course id] Canvas course Id to get info on
     * @param {boolean} [opts.includeSyllabus] If truthy, includes
     *   syllabus body
     * @param {boolean} [opts.includeTerm] If truthy, includes term
     * @param {boolean} [opts.includeAccount] If truthy, includes account
     *   Id
     * @param {boolean} [opts.includeDescription] If truthy, includes
     *   public description
     * @param {boolean} [opts.includeSections] If truthy, includes
     *   sections
     * @param {boolean} [opts.includeTeachers] If truthy, includes
     *   teachers
     * @param {boolean} [opts.includeCourseImage] If truthy, includes the
     *   course image
     * @param {boolean} [opts.includeNeedsGradingCount] If truthy,
     *   includes the number of students who still need to be graded
     * @param {APIConfig} [config] custom configuration for this specific endpoint
     *   call (overwrites defaults that were included when api was initialized)
     * @returns {Promise<CanvasCourse>} Canvas course {@link https://canvas.instructure.com/doc/api/courses.html#Course}
     */
    ECatCourse.prototype.get = function (opts, config) {
        var _a;
        if (opts === void 0) { opts = {}; }
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_b) {
                return [2 /*return*/, this.visitEndpoint({
                        config: config,
                        action: 'get info on a specific course',
                        path: "".concat(API_PREFIX_1.default, "/courses/").concat((_a = opts.courseId) !== null && _a !== void 0 ? _a : this.defaultCourseId),
                        method: 'GET',
                        params: {
                            include: utils_1.default.genIncludesList({
                                syllabus_body: opts.includeSyllabus,
                                term: opts.includeTerm,
                                account: opts.includeAccount,
                                public_description: opts.includeDescription,
                                sections: opts.includeSections,
                                teachers: opts.includeTeachers,
                                course_image: opts.includeCourseImage,
                                needs_grading_count: opts.includeNeedsGradingCount,
                            }),
                        },
                    })];
            });
        });
    };
    /**
     * Update whether the course is published or not
     * @author Gabe Abrams
     * @method updatePublishState
     * @memberof api.course
     * @instance
     * @async
     * @param {object} [opts] object containing all arguments
     * @param {number} [opts.courseId=default course id] Canvas course Id to
     *   modify
     * @param {boolean} [opts.isPublished] if true, publish the course. Otherwise,
     *   unpublish the course
     */
    ECatCourse.prototype.updatePublishState = function (opts, config) {
        var _a;
        if (opts === void 0) { opts = {}; }
        return __awaiter(this, void 0, void 0, function () {
            var course, nowPublished;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0: return [4 /*yield*/, this.visitEndpoint({
                            config: config,
                            action: 'update the published state of a specific course',
                            path: "".concat(API_PREFIX_1.default, "/courses/").concat((_a = opts.courseId) !== null && _a !== void 0 ? _a : this.defaultCourseId),
                            method: 'PUT',
                            params: {
                                'course[event]': (opts.isPublished
                                    ? 'offer'
                                    : 'claim'),
                            },
                        })];
                    case 1:
                        course = _b.sent();
                        nowPublished = (course.workflow_state !== 'unpublished');
                        if (nowPublished !== opts.isPublished) {
                            throw new caccl_error_1.default({
                                message: 'The course published state could not be updated, probably because the course already has graded content.',
                                code: ErrorCode_1.default.CoursePublishedStateNotUpdated,
                            });
                        }
                        return [2 /*return*/, course];
                }
            });
        });
    };
    /*------------------------------------------------------------------------*/
    /*                               Enrollments                              */
    /*------------------------------------------------------------------------*/
    /**
     * Gets the list of enrollments in a course
     * @author Gabe Abrams
     * @method listEnrollments
     * @memberof api.course
     * @instance
     * @async
     * @param {object} [opts] object containing all arguments
     * @param {number} [opts.courseId=default course id] Canvas course Id to query
     * @param {string} [opts.types=all] list of enrollment types to include:
     *   ['student', 'ta', 'teacher', 'designer', 'observer']
     *   Defaults to all types.
     * @param {boolean} [opts.activeOnly] If truthy, only active
     *   enrollments included
     * @param {boolean} [opts.includeAvatar] If truthy, avatar_url is
     *   included
     * @param {boolean} [opts.includeGroups] If truthy, group_ids is
     *   included
     * @param {APIConfig} [config] custom configuration for this specific endpoint
     *   call (overwrites defaults that were included when api was initialized)
     * @returns {Promise<CanvasEnrollment[]>} list of Canvas Enrollments {@link https://canvas.instructure.com/doc/api/enrollments.html#Enrollment}
     */
    ECatCourse.prototype.listEnrollments = function (opts, config) {
        var _a;
        if (opts === void 0) { opts = {}; }
        return __awaiter(this, void 0, void 0, function () {
            var params;
            return __generator(this, function (_b) {
                params = {};
                // Pre-process enrollment types
                if (opts.types) {
                    params.type = opts.types.map(function (type) {
                        if (type.includes('Enrollment')) {
                            return type;
                        }
                        return "".concat(type.charAt(0).toUpperCase()).concat(type.substring(1), "Enrollment");
                    });
                }
                // Filter to only active
                if (opts.activeOnly) {
                    params.state = ['active'];
                }
                // Include avatar
                if (opts.includeAvatar) {
                    params.include = ['avatar_url'];
                }
                // Include groups
                if (opts.includeGroups) {
                    if (!params.include) {
                        params.include = [];
                    }
                    params.include.push('group_ids');
                }
                return [2 /*return*/, this.visitEndpoint({
                        config: config,
                        action: 'get enrollments from a course',
                        params: params,
                        path: "".concat(API_PREFIX_1.default, "/courses/").concat((_a = opts.courseId) !== null && _a !== void 0 ? _a : this.defaultCourseId, "/enrollments"),
                        method: 'GET',
                    })];
            });
        });
    };
    /**
     * Get the list of student enrollments in a course
     * @author Gabe Abrams
     * @method listStudentEnrollments
     * @memberof api.course
     * @instance
     * @async
     * @param {object} [opts] object containing all arguments
     * @param {number} [opts.courseId=default course id] Canvas course Id to query
     * @param {string} [opts.activeOnly] If truthy, only active
     *   enrollments included
     * @param {string} [opts.includeAvatar] If truthy, avatar_url is
     *   included
     * @param {string} [opts.includeGroups] If truthy, group_ids is
     *   included
     * @param {APIConfig} [config] custom configuration for this specific endpoint
     *   call (overwrites defaults that were included when api was initialized)
     * @returns {Promise<CanvasEnrollment[]>} list of Canvas Enrollments {@link https://canvas.instructure.com/doc/api/enrollments.html#Enrollment}
     */
    ECatCourse.prototype.listStudentEnrollments = function (opts, config) {
        if (opts === void 0) { opts = {}; }
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.api.course.listEnrollments(__assign(__assign({}, opts), { types: ['student'] }), config)];
            });
        });
    };
    /**
     * Gets the list of TAs and Teacher enrollments in a course
     * @author Gabe Abrams
     * @method listTeachingTeamMemberEnrollments
     * @memberof api.course
     * @instance
     * @async
     * @param {object} [opts] object containing all arguments
     * @param {number} [opts.courseId=default course id] Canvas course Id to query
     * @param {string} [opts.activeOnly] If truthy, only active
     *   enrollments included
     * @param {string} [opts.includeAvatar] If truthy, avatar_url is
     *   included
     * @param {string} [opts.includeGroups] If truthy, group_ids is
     *   included
     * @param {APIConfig} [config] custom configuration for this specific endpoint
     *   call (overwrites defaults that were included when api was initialized)
     * @returns {Promise<CanvasEnrollment[]>} list of Canvas Enrollments {@link https://canvas.instructure.com/doc/api/enrollments.html#Enrollment}
     */
    ECatCourse.prototype.listTeachingTeamMemberEnrollments = function (opts, config) {
        if (opts === void 0) { opts = {}; }
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.api.course.listEnrollments(__assign(__assign({}, opts), { types: ['ta', 'teacher'] }), config)];
            });
        });
    };
    /**
     * Gets the list of designer enrollments in a course
     * @author Gabe Abrams
     * @method listDesignerEnrollments
     * @memberof api.course
     * @instance
     * @async
     * @param {object} [opts] object containing all arguments
     * @param {number} [opts.courseId=default course id] Canvas course Id to query
     * @param {string} [opts.activeOnly] If truthy, only active
     *   enrollments included
     * @param {string} [opts.includeAvatar] If truthy, avatar_url is
     *   included
     * @param {string} [opts.includeGroups] If truthy, group_ids is
     *   included
     * @param {APIConfig} [config] custom configuration for this specific endpoint
     *   call (overwrites defaults that were included when api was initialized)
     * @returns {Promise<CanvasEnrollment[]>} list of Canvas Enrollments {@link https://canvas.instructure.com/doc/api/enrollments.html#Enrollment}
     */
    ECatCourse.prototype.listDesignerEnrollments = function (opts, config) {
        if (opts === void 0) { opts = {}; }
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.api.course.listEnrollments(__assign(__assign({}, opts), { types: ['designer'] }), config)];
            });
        });
    };
    /**
     * Gets the list of observer enrollments in a course
     * @author Gabe Abrams
     * @method listObserverEnrollments
     * @memberof api.course
     * @instance
     * @async
     * @param {object} [opts] object containing all arguments
     * @param {number} [opts.courseId=default course id] Canvas course Id to query
     * @param {string} [opts.activeOnly] If truthy, only active
     *   enrollments included
     * @param {string} [opts.includeAvatar] If truthy, avatar_url is
     *   included
     * @param {string} [opts.includeGroups] If truthy, group_ids is
     *   included
     * @param {APIConfig} [config] custom configuration for this specific endpoint
     *   call (overwrites defaults that were included when api was initialized)
     * @returns {Promise<CanvasEnrollment[]>} list of Canvas Enrollments {@link https://canvas.instructure.com/doc/api/enrollments.html#Enrollment}
     */
    ECatCourse.prototype.listObserverEnrollments = function (opts, config) {
        if (opts === void 0) { opts = {}; }
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.api.course.listEnrollments(__assign(__assign({}, opts), { types: ['observer'] }), config)];
            });
        });
    };
    /*------------------------------------------------------------------------*/
    /*                                  Users                                 */
    /*------------------------------------------------------------------------*/
    /**
     * Gets info on a specific user in a course
     * @author Gabe Abrams
     * @method getUser
     * @memberof api.course
     * @instance
     * @async
     * @param {object} opts object containing all arguments
     * @param {number} opts.userId Canvas user Id to get
     * @param {number} [opts.courseId=default course id] Canvas course Id to query
     * @param {boolean} [opts.includeEmail] If true, user email is included
     * @param {boolean} [opts.includeEnrollments] If true, user's enrollments
     *   in this course are included
     * @param {boolean} [opts.includeLocked] If true, includes whether this
     *   enrollment is locked
     * @param {boolean} [opts.includeAvatar] If true, user avatar url is
     *   included
     * @param {boolean} [opts.includeBio] If true, user bio is included
     * @param {APIConfig} [config] custom configuration for this specific endpoint
     *   call (overwrites defaults that were included when api was initialized)
     * @returns {Promise<CanvasUser>} Canvas user {@link https://canvas.instructure.com/doc/api/users.html#User}
     */
    ECatCourse.prototype.getUser = function (opts, config) {
        var _a;
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_b) {
                return [2 /*return*/, this.visitEndpoint({
                        config: config,
                        action: 'get info on a user in a course',
                        path: "".concat(API_PREFIX_1.default, "/courses/").concat((_a = opts.courseId) !== null && _a !== void 0 ? _a : this.defaultCourseId, "/users/").concat(opts.userId),
                        method: 'GET',
                        params: {
                            include: utils_1.default.genIncludesList({
                                email: opts.includeEmail,
                                enrollments: opts.includeEnrollments,
                                locked: opts.includeLocked,
                                avatar_url: opts.includeAvatar,
                                bio: opts.includeBio,
                            }),
                        },
                    })];
            });
        });
    };
    /**
     * Gets info on all users in a course
     * @author Gabe Abrams
     * @method listUsers
     * @memberof api.course
     * @instance
     * @async
     * @param {object} [opts] object containing all arguments
     * @param {number} [opts.courseId=default course id] Canvas course Id to query
     * @param {string} [opts.types=all] list of enrollment types to include:
     *   ['student', 'ta', 'teacher', 'designer', 'observer']
     *   Defaults to all types.
     * @param {boolean} [opts.includeEmail] If true, user email is included
     * @param {boolean} [opts.includeEnrollments] If true, user's enrollments
     *   in this course are included
     * @param {boolean} [opts.includeLocked] If true, includes whether this
     *   enrollment is locked
     * @param {boolean} [opts.includeAvatar] If true, user avatar url is
     *   included
     * @param {boolean} [opts.includeBio] If true, user bio is included
     * @param {APIConfig} [config] custom configuration for this specific endpoint
     *   call (overwrites defaults that were included when api was initialized)
     * @returns {Promise<CanvasUser[]>} Canvas users {@link https://canvas.instructure.com/doc/api/users.html#User}
     */
    ECatCourse.prototype.listUsers = function (opts, config) {
        var _a;
        if (opts === void 0) { opts = {}; }
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_b) {
                return [2 /*return*/, this.visitEndpoint({
                        config: config,
                        action: 'get info on all users in a course',
                        path: "".concat(API_PREFIX_1.default, "/courses/").concat((_a = opts.courseId) !== null && _a !== void 0 ? _a : this.defaultCourseId, "/users"),
                        method: 'GET',
                        params: {
                            enrollment_type: opts.types,
                            include: utils_1.default.genIncludesList({
                                email: opts.includeEmail,
                                enrollments: opts.includeEnrollments,
                                locked: opts.includeLocked,
                                avatar_url: opts.includeAvatar,
                                bio: opts.includeBio,
                            }),
                        },
                    })];
            });
        });
    };
    /**
     * Gets the list of students in a course
     * @author Gabe Abrams
     * @method listStudents
     * @memberof api.course
     * @instance
     * @async
     * @param {object} [opts] object containing all arguments
     * @param {number} [opts.courseId=default course id] Canvas course Id to query
     * @param {string} [opts.activeOnly] If truthy, only active
     *   enrollments included
     * @param {boolean} [opts.includeEmail] If true, user email is included
     * @param {boolean} [opts.includeEnrollments] If true, user's enrollments
     *   in this course are included
     * @param {boolean} [opts.includeLocked] If true, includes whether this
     *   enrollment is locked
     * @param {boolean} [opts.includeAvatar] If true, user avatar url is
     *   included
     * @param {boolean} [opts.includeBio] If true, user bio is included
     * @param {APIConfig} [config] custom configuration for this specific endpoint
     *   call (overwrites defaults that were included when api was initialized)
     * @returns {Promise<CanvasUser[]>} list of Canvas Users {@link https://canvas.instructure.com/doc/api/users.html#User}
     */
    ECatCourse.prototype.listStudents = function (opts, config) {
        if (opts === void 0) { opts = {}; }
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.api.course.listUsers(__assign(__assign({}, opts), { types: ['student'] }), config)];
            });
        });
    };
    /**
     * Gets the list of TAs and Teachers in a course
     * @author Gabe Abrams
     * @method listTeachingTeamMembers
     * @memberof api.course
     * @instance
     * @async
     * @param {object} [opts] object containing all arguments
     * @param {number} [opts.courseId=default course id] Canvas course Id to query
     * @param {string} [opts.activeOnly] If truthy, only active
     *   enrollments included
     * @param {boolean} [opts.includeEmail] If true, user email is included
     * @param {boolean} [opts.includeEnrollments] If true, user's enrollments
     *   in this course are included
     * @param {boolean} [opts.includeLocked] If true, includes whether this
     *   enrollment is locked
     * @param {boolean} [opts.includeAvatar] If true, user avatar url is
     *   included
     * @param {boolean} [opts.includeBio] If true, user bio is included
     * @param {APIConfig} [config] custom configuration for this specific endpoint
     *   call (overwrites defaults that were included when api was initialized)
     * @returns {Promise<CanvasUser[]>} list of Canvas Users {@link https://canvas.instructure.com/doc/api/users.html#User}
     */
    ECatCourse.prototype.listTeachingTeamMembers = function (opts, config) {
        if (opts === void 0) { opts = {}; }
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.api.course.listUsers(__assign(__assign({}, opts), { types: ['ta', 'teacher'] }), config)];
            });
        });
    };
    /**
     * Gets the list of TAs in a course
     * @author Gabe Abrams
     * @method listTAs
     * @memberof api.course
     * @instance
     * @async
     * @param {object} [opts] object containing all arguments
     * @param {number} [opts.courseId=default course id] Canvas course Id to query
     * @param {string} [opts.activeOnly] If truthy, only active
     *   enrollments included
     * @param {boolean} [opts.includeEmail] If true, user email is included
     * @param {boolean} [opts.includeEnrollments] If true, user's enrollments
     *   in this course are included
     * @param {boolean} [opts.includeLocked] If true, includes whether this
     *   enrollment is locked
     * @param {boolean} [opts.includeAvatar] If true, user avatar url is
     *   included
     * @param {boolean} [opts.includeBio] If true, user bio is included
     * @param {APIConfig} [config] custom configuration for this specific endpoint
     *   call (overwrites defaults that were included when api was initialized)
     * @returns {Promise<CanvasUser[]>} list of Canvas Users {@link https://canvas.instructure.com/doc/api/users.html#User}
     */
    ECatCourse.prototype.listTAs = function (opts, config) {
        if (opts === void 0) { opts = {}; }
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.api.course.listUsers(__assign(__assign({}, opts), { types: ['ta'] }), config)];
            });
        });
    };
    /**
     * Gets the list of teachers in a course
     * @author Gabe Abrams
     * @method listTeachers
     * @memberof api.course
     * @instance
     * @async
     * @param {object} [opts] object containing all arguments
     * @param {number} [opts.courseId=default course id] Canvas course Id to query
     * @param {string} [opts.activeOnly] If truthy, only active
     *   enrollments included
     * @param {boolean} [opts.includeEmail] If true, user email is included
     * @param {boolean} [opts.includeEnrollments] If true, user's enrollments
     *   in this course are included
     * @param {boolean} [opts.includeLocked] If true, includes whether this
     *   enrollment is locked
     * @param {boolean} [opts.includeAvatar] If true, user avatar url is
     *   included
     * @param {boolean} [opts.includeBio] If true, user bio is included
     * @param {APIConfig} [config] custom configuration for this specific endpoint
     *   call (overwrites defaults that were included when api was initialized)
     * @returns {Promise<CanvasUser[]>} list of Canvas Users {@link https://canvas.instructure.com/doc/api/users.html#User}
     */
    ECatCourse.prototype.listTeachers = function (opts, config) {
        if (opts === void 0) { opts = {}; }
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.api.course.listUsers(__assign(__assign({}, opts), { types: ['teacher'] }), config)];
            });
        });
    };
    /**
     * Gets the list of designers in a course
     * @author Gabe Abrams
     * @method listDesigners
     * @memberof api.course
     * @instance
     * @async
     * @param {object} [opts] object containing all arguments
     * @param {number} [opts.courseId=default course id] Canvas course Id to query
     * @param {string} [opts.activeOnly] If truthy, only active
     *   enrollments included
     * @param {boolean} [opts.includeEmail] If true, user email is included
     * @param {boolean} [opts.includeEnrollments] If true, user's enrollments
     *   in this course are included
     * @param {boolean} [opts.includeLocked] If true, includes whether this
     *   enrollment is locked
     * @param {boolean} [opts.includeAvatar] If true, user avatar url is
     *   included
     * @param {boolean} [opts.includeBio] If true, user bio is included
     * @param {APIConfig} [config] custom configuration for this specific endpoint
     *   call (overwrites defaults that were included when api was initialized)
     * @returns {Promise<CanvasUser[]>} list of Canvas Users {@link https://canvas.instructure.com/doc/api/users.html#User}
     */
    ECatCourse.prototype.listDesigners = function (opts, config) {
        if (opts === void 0) { opts = {}; }
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.api.course.listUsers(__assign(__assign({}, opts), { types: ['designer'] }), config)];
            });
        });
    };
    /**
     * Gets the list of observers in a course
     * @author Gabe Abrams
     * @method listObservers
     * @memberof api.course
     * @instance
     * @async
     * @param {object} [opts] object containing all arguments
     * @param {number} [opts.courseId=default course id] Canvas course Id to query
     * @param {string} [opts.activeOnly] If truthy, only active
     *   enrollments included
     * @param {boolean} [opts.includeEmail] If true, user email is included
     * @param {boolean} [opts.includeEnrollments] If true, user's enrollments
     *   in this course are included
     * @param {boolean} [opts.includeLocked] If true, includes whether this
     *   enrollment is locked
     * @param {boolean} [opts.includeAvatar] If true, user avatar url is
     *   included
     * @param {boolean} [opts.includeBio] If true, user bio is included
     * @param {APIConfig} [config] custom configuration for this specific endpoint
     *   call (overwrites defaults that were included when api was initialized)
     * @returns {Promise<CanvasUser[]>} list of Canvas Users {@link https://canvas.instructure.com/doc/api/users.html#User}
     */
    ECatCourse.prototype.listObservers = function (opts, config) {
        if (opts === void 0) { opts = {}; }
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.api.course.listUsers(__assign(__assign({}, opts), { types: ['observer'] }), config)];
            });
        });
    };
    /*------------------------------------------------------------------------*/
    /*                               Migrations                               */
    /*------------------------------------------------------------------------*/
    /**
     * Wait for a content migration to reach one of a set of workflow states
     * @author Yuen Ler Chow
     * @param opts object containing all arguments
     * @param opts.courseId Canvas course Id of the course being migrated into
     * @param opts.contentMigrationId Canvas id of the content migration to watch
     * @param opts.timeoutMs maximum time in milliseconds to wait for one of the
     *   workflow states to be reached
     * @param opts.workflowStatesToWaitFor workflow states to wait for
     * @param [opts.progressUrl] url of the migration's progress, from Canvas.
     *   Only used if onProgress was provided
     * @param [opts.onProgress] called with how far along the migration is, as a
     *   percentage, each time the migration is checked on
     * @returns status of the content migration once it reached one of the states
     */
    ECatCourse.prototype.waitForContentMigration = function (opts) {
        return __awaiter(this, void 0, void 0, function () {
            var CHECK_INTERVAL_MS, numIterations, i, status_1, progressId, progress, err_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        CHECK_INTERVAL_MS = 500;
                        numIterations = Math.ceil(opts.timeoutMs / CHECK_INTERVAL_MS);
                        i = 0;
                        _a.label = 1;
                    case 1:
                        if (!(i < numIterations)) return [3 /*break*/, 9];
                        // Wait for CHECK_INTERVAL_MS
                        return [4 /*yield*/, new Promise(function (resolve) {
                                setTimeout(resolve, CHECK_INTERVAL_MS);
                            })];
                    case 2:
                        // Wait for CHECK_INTERVAL_MS
                        _a.sent();
                        return [4 /*yield*/, this.visitEndpoint({
                                path: "".concat(API_PREFIX_1.default, "/courses/").concat(opts.courseId, "/content_migrations/").concat(opts.contentMigrationId),
                                action: 'check the status of a content migration',
                                method: 'GET',
                            })];
                    case 3:
                        status_1 = _a.sent();
                        if (!(opts.onProgress && opts.progressUrl)) return [3 /*break*/, 7];
                        progressId = opts.progressUrl.split('/').pop();
                        _a.label = 4;
                    case 4:
                        _a.trys.push([4, 6, , 7]);
                        return [4 /*yield*/, this.visitEndpoint({
                                path: "".concat(API_PREFIX_1.default, "/progress/").concat(progressId),
                                action: 'check the progress of a content migration',
                                method: 'GET',
                            })];
                    case 5:
                        progress = _a.sent();
                        opts.onProgress(Number(progress.completion) || 0);
                        return [3 /*break*/, 7];
                    case 6:
                        err_1 = _a.sent();
                        return [3 /*break*/, 7];
                    case 7:
                        if (opts.workflowStatesToWaitFor.includes(status_1.workflow_state)) {
                            return [2 /*return*/, status_1];
                        }
                        _a.label = 8;
                    case 8:
                        i++;
                        return [3 /*break*/, 1];
                    case 9: 
                    // None of the workflow states were reached in time
                    throw new caccl_error_1.default({
                        message: 'Migration timed out',
                        code: ErrorCode_1.default.MigrationTimeout,
                    });
                }
            });
        });
    };
    /**
     * List the issues Canvas ran into while migrating
     * @author Yuen Ler Chow
     * @param opts object containing all arguments
     * @param opts.courseId Canvas course Id of the course being migrated into
     * @param opts.contentMigrationId Canvas id of the content migration to check
     * @param opts.migrationIssuesCount number of issues Canvas ran into
     * @returns the issues, or an empty list if there weren't any
     */
    ECatCourse.prototype.listMigrationIssues = function (opts) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                // Nothing to report
                if (!opts.migrationIssuesCount) {
                    return [2 /*return*/, []];
                }
                // Go to the api endpoint to get a list of migration issues
                return [2 /*return*/, this.visitEndpoint({
                        path: "".concat(API_PREFIX_1.default, "/courses/").concat(opts.courseId, "/content_migrations/").concat(opts.contentMigrationId, "/migration_issues"),
                        action: 'get migration issues',
                        method: 'GET',
                    })];
            });
        });
    };
    /**
     * Get the map of source course asset ids to the ids of their counterparts in
     *   the destination course, for a content migration. Canvas keeps this map
     *   for the course pair, so it also covers items an earlier migration
     *   brought over, and it's the only reliable way to find the copy of a
     *   source item: a migration updates an item it already brought over
     *   instead of making a second one, so the copy can't be spotted by looking
     *   for ids that are new
     * @author Yuen Ler Chow
     * @method getContentMigrationAssetIdMapping
     * @memberof api.course
     * @instance
     * @async
     * @param {object} opts object containing all arguments
     * @param {number} opts.contentMigrationId Canvas id of the content migration
     * @param {number} [opts.courseId=default course id] Canvas id of the course
     *   that was migrated into
     * @param {APIConfig} [config] custom configuration for this specific endpoint
     *   call (overwrites defaults that were included when api was initialized)
     * @returns {object} keyed by asset type (assignments, discussion_topics,
     *   files, modules, module_items, pages, quizzes, verifiers). Each type holds
     *   two kinds of entries. Assets from this migration's source course are
     *   keyed by their source id and map straight to the destination id, for
     *   example { assignments: { '123': '456' } }. Other entries are keyed by
     *   Canvas's own migration id ("g" and 32 hex characters) and hold an object
     *   with an empty source and the destination's details, so they can't be
     *   traced back to a source asset
     */
    ECatCourse.prototype.getContentMigrationAssetIdMapping = function (opts, config) {
        var _a;
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_b) {
                return [2 /*return*/, this.visitEndpoint({
                        config: config,
                        action: 'get the asset id mapping for a content migration',
                        path: "".concat(API_PREFIX_1.default, "/courses/").concat((_a = opts.courseId) !== null && _a !== void 0 ? _a : this.defaultCourseId, "/content_migrations/").concat(opts.contentMigrationId, "/asset_id_mapping"),
                        method: 'GET',
                    })];
            });
        });
    };
    /**
     * Perform a course content migration
     * @author Yuen Ler Chow
     * @method migrateContent
     * @memberof api.course
     * @instance
     * @async
     * @param {object} opts object containing all arguments
     * @param {number} [opts.sourceCourseId=default course id] Canvas course Id of
     *   the source course
     * @param {number} opts.destinationCourseId Canvas course Id of the
     *   destination course
     * @param {object} opts.include object containing all items and their ids to
     *   include
     * @param {number[]} [opts.include.fileIds = []] list of file ids to include
     * @param {number[]} [opts.include.quizIds = []] list of quiz ids to include
     * @param {number[]} [opts.include.assignmentIds = []] list of assignment ids
     *   to include
     * @param {number[]} [opts.include.assignmentGroupIds = []] list of assignment
     *   group ids to include. Without these, Canvas puts every imported
     *   assignment into one "Imported Assignments" group instead of recreating
     *   the groups the assignments came from. Only the assignments listed in
     *   assignmentIds are copied either way: a group that has none of them is
     *   created empty
     * @param {number[]} [opts.include.questionBankIds = []] list of classic quiz
     *   question bank ids to include. Without these, the question groups in the
     *   copied quizzes that pull from a bank are left without one. Only banks in
     *   the source course can be copied
     * @param {number[]} [opts.include.announcementIds = []] list of announcement
     *   ids to include
     * @param {number[]} [opts.include.discussionIds = []] list of discussion ids
     *   to include
     * @param {number[]} [opts.include.moduleIds = []] list of module ids to
     *   include
     * @param {number[]} [opts.include.pageIds = []] list of page ids to include
     * @param {number[]} [opts.include.rubricIds = []] list of rubric ids to
     *   include
     * @param {DateShiftOptions} opts.dateShiftOptions options for shifting dates
     * @param {boolean} [opts.includeCourseSettings] if true, also copy the source
     *   course's settings into the destination course
     * @param {function} [opts.onProgress] called with how far along the
     *   migration is, as a percentage, while waiting for it to finish
     * @param {number} [opts.timeoutMs = 5 minutes] maximum time in milliseconds
     *   to wait for course migration to finish
     * @param {APIConfig} [config] custom configuration for this specific endpoint
     * @returns {object} { contentMigration, migrationIssues }: the content
     *   migration once it finished, and the issues Canvas ran into. Issues are
     *   returned rather than thrown because Canvas still migrates the content
     *   when it reports them (a broken link, a question bank the user can't
     *   reach), so it's up to the caller to decide what to do about each one.
     *   The migration's id is needed to ask Canvas which items it produced, via
     *   api.course.getContentMigrationAssetIdMapping
     */
    ECatCourse.prototype.migrateContent = function (opts) {
        return __awaiter(this, void 0, void 0, function () {
            var sourceCourseId, destinationCourseId, include, dateShiftOptions, includeCourseSettings, onProgress, _a, timeoutMs, _b, fileIds, _c, quizIds, _d, assignmentIds, _e, assignmentGroupIds, _f, questionBankIds, _g, announcementIds, _h, discussionTopicsIds, _j, moduleIds, _k, pageIds, _l, rubricIds, shiftDatesOpts, params, _m, daySubstitutionMap_1, contentMigration, status_2, migrationIssues, err_2;
            return __generator(this, function (_o) {
                switch (_o.label) {
                    case 0:
                        sourceCourseId = opts.sourceCourseId, destinationCourseId = opts.destinationCourseId, include = opts.include, dateShiftOptions = opts.dateShiftOptions, includeCourseSettings = opts.includeCourseSettings, onProgress = opts.onProgress, _a = opts.timeoutMs, timeoutMs = _a === void 0 ? 300000 : _a;
                        _b = include.fileIds, fileIds = _b === void 0 ? [] : _b, _c = include.quizIds, quizIds = _c === void 0 ? [] : _c, _d = include.assignmentIds, assignmentIds = _d === void 0 ? [] : _d, _e = include.assignmentGroupIds, assignmentGroupIds = _e === void 0 ? [] : _e, _f = include.questionBankIds, questionBankIds = _f === void 0 ? [] : _f, _g = include.announcementIds, announcementIds = _g === void 0 ? [] : _g, _h = include.discussionTopicsIds, discussionTopicsIds = _h === void 0 ? [] : _h, _j = include.moduleIds, moduleIds = _j === void 0 ? [] : _j, _k = include.pageIds, pageIds = _k === void 0 ? [] : _k, _l = include.rubricIds, rubricIds = _l === void 0 ? [] : _l;
                        shiftDatesOpts = (dateShiftOptions.dateHandling === DateHandling_1.DateHandlingType.ShiftDates
                            ? dateShiftOptions
                            : undefined);
                        params = {
                            migration_type: 'course_copy_importer',
                            'settings[source_course_id]': sourceCourseId,
                            'settings[overwrite_quizzes]': true,
                            // Add selected ids to the request
                            'select[files]': utils_1.default.includeTruthyElementsExcludeIfEmpty(fileIds),
                            'select[quizzes]': utils_1.default.includeTruthyElementsExcludeIfEmpty(quizIds),
                            'select[assignments]': utils_1.default.includeTruthyElementsExcludeIfEmpty(assignmentIds),
                            // NOTE: assignment groups are not part of the documented API
                            // but this does work as of 10/28/26
                            'select[assignment_groups]': utils_1.default.includeTruthyElementsExcludeIfEmpty(assignmentGroupIds),
                            // NOTE: question banks are not part of the documented API
                            // but this does work as of 12/21/26
                            'select[assessment_question_banks]': utils_1.default.includeTruthyElementsExcludeIfEmpty(questionBankIds),
                            'select[announcements]': utils_1.default.includeTruthyElementsExcludeIfEmpty(announcementIds),
                            'select[discussion_topics]': utils_1.default.includeTruthyElementsExcludeIfEmpty(discussionTopicsIds),
                            'select[modules]': utils_1.default.includeTruthyElementsExcludeIfEmpty(moduleIds),
                            'select[pages]': utils_1.default.includeTruthyElementsExcludeIfEmpty(pageIds),
                            'select[rubrics]': utils_1.default.includeTruthyElementsExcludeIfEmpty(rubricIds),
                            'select[all_course_settings]': utils_1.default.includeIfTruthy(includeCourseSettings),
                            // If we remove dates we don't need to provide start and end dates,
                            // but if we shift dates, we do
                            'date_shift_options[remove_dates]': utils_1.default.includeIfTruthy(dateShiftOptions.dateHandling === DateHandling_1.DateHandlingType.RemoveDates),
                            'date_shift_options[shift_dates]': utils_1.default.includeIfTruthy(dateShiftOptions.dateHandling === DateHandling_1.DateHandlingType.ShiftDates),
                            'date_shift_options[old_start_date]': utils_1.default.includeIfDate(shiftDatesOpts === null || shiftDatesOpts === void 0 ? void 0 : shiftDatesOpts.oldStart),
                            'date_shift_options[old_end_date]': utils_1.default.includeIfDate(shiftDatesOpts === null || shiftDatesOpts === void 0 ? void 0 : shiftDatesOpts.oldEnd),
                            'date_shift_options[new_start_date]': utils_1.default.includeIfDate(shiftDatesOpts === null || shiftDatesOpts === void 0 ? void 0 : shiftDatesOpts.newStart),
                            'date_shift_options[new_end_date]': utils_1.default.includeIfDate(shiftDatesOpts === null || shiftDatesOpts === void 0 ? void 0 : shiftDatesOpts.newEnd),
                        };
                        // Translate input (day of week map) to number-based params that Canvas uses
                        if (shiftDatesOpts) {
                            _m = shiftDatesOpts.daySubstitutionMap, daySubstitutionMap_1 = _m === void 0 ? {} : _m;
                            Object.keys(daySubstitutionMap_1).forEach(function (k) {
                                var key = k;
                                var originalDayNum = DateHandling_1.dayOfWeekToNumber[key];
                                var replacementDayNum = DateHandling_1.dayOfWeekToNumber[daySubstitutionMap_1[key]];
                                params["date_shift_options[day_substitutions][".concat(originalDayNum, "]")] = replacementDayNum;
                            });
                        }
                        _o.label = 1;
                    case 1:
                        _o.trys.push([1, 5, , 6]);
                        return [4 /*yield*/, this.visitEndpoint({
                                path: "".concat(API_PREFIX_1.default, "/courses/").concat(destinationCourseId, "/content_migrations"),
                                action: 'perform a course content migration',
                                method: 'POST',
                                params: params,
                            })];
                    case 2:
                        contentMigration = _o.sent();
                        return [4 /*yield*/, this.waitForContentMigration({
                                courseId: destinationCourseId,
                                contentMigrationId: contentMigration.id,
                                timeoutMs: timeoutMs,
                                workflowStatesToWaitFor: ['completed', 'failed'],
                                progressUrl: contentMigration.progress_url,
                                onProgress: onProgress,
                            })];
                    case 3:
                        status_2 = _o.sent();
                        return [4 /*yield*/, this.listMigrationIssues({
                                courseId: destinationCourseId,
                                contentMigrationId: contentMigration.id,
                                migrationIssuesCount: status_2.migration_issues_count,
                            })];
                    case 4:
                        migrationIssues = _o.sent();
                        // The caller needs the id to look up what the migration produced
                        return [2 /*return*/, {
                                contentMigration: status_2,
                                migrationIssues: migrationIssues,
                            }];
                    case 5:
                        err_2 = _o.sent();
                        if (err_2 instanceof caccl_error_1.default) {
                            // Rethrow the error (it's already in the right format)
                            throw err_2;
                        }
                        // An unknown error occurred. Throw a new error
                        throw new caccl_error_1.default({
                            message: err_2,
                            code: ErrorCode_1.default.MigrationIssue,
                        });
                    case 6: return [2 /*return*/];
                }
            });
        });
    };
    return ECatCourse;
}(EndpointCategory_1.default));
/*------------------------------------------------------------------------*/
/*                                 Export                                 */
/*------------------------------------------------------------------------*/
exports.default = ECatCourse;
//# sourceMappingURL=index.js.map