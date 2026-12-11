import teachersRaw from "../../content/teacher_teacher.json";
import teacherLangsRaw from "../../content/teacher_teacher_language.json";
import coursesRaw from "../../content/course_course.json";
import courseBooksRaw from "../../content/course_book.json";
import courseCourseBooksRaw from "../../content/course_course_book.json";
import languagesRaw from "../../content/course_language.json";
import picturesRaw from "../../content/gallery_pictures.json";
import mediaTypesRaw from "../../content/gallery_mediatype.json";
import videosRaw from "../../content/gallery_video.json";
import branchesRaw from "../../content/main_branch.json";
import educationTermsRaw from "../../content/education_term.json";
import usersRaw from "../../content/accounts_customuser.example.json";

function ensureArray(val) {
  return Array.isArray(val) ? val : [];
}

function toMap(arr, key) {
  const map = {};
  ensureArray(arr).forEach((item) => {
    if (item && item[key] != null) map[item[key]] = item;
  });
  return map;
}

function toMultiMap(arr, key) {
  const map = {};
  ensureArray(arr).forEach((item) => {
    if (item && item[key] != null) {
      if (!map[item[key]]) map[item[key]] = [];
      map[item[key]].push(item);
    }
  });
  return map;
}

const userMap = toMap(usersRaw, "id");
const langMap = toMap(languagesRaw, "id");
const bookMap = toMap(courseBooksRaw, "id");
const mediaTypeMap = toMap(mediaTypesRaw, "id");
const courseBookByCourse = toMultiMap(courseCourseBooksRaw, "course_id");
const teacherLangByTeacher = toMultiMap(teacherLangsRaw, "teacher_id");
const teacherBranchByTeacher = {};

ensureArray(educationTermsRaw).forEach((term) => {
  if (term.teacher_id != null && term.branch_id != null) {
    teacherBranchByTeacher[term.teacher_id] = term.branch_id;
  }
});

function getBranchData() {
  return ensureArray(branchesRaw).map((b) => {
    const name = b.branch_name || "Branch";
    return {
      ...b,
      branch_name: name,
      name,
      short: b.slug || name.split(" ")[0] || "Branch",
      branch_address: b.branch_address || "",
      manager_mobile: b.manager_mobile || "",
    };
  });
}

function getTeachers() {
  return ensureArray(teachersRaw).map((t) => {
    const userId = t.user_id != null ? String(t.user_id) : null;
    const user = userId ? userMap[userId] : null;
    const branchId = user?.branch_id != null
      ? Number(user.branch_id)
      : (teacherBranchByTeacher[userId] != null ? Number(teacherBranchByTeacher[userId]) : 1);

    const langs = ensureArray(teacherLangByTeacher[userId] || []);
    const language = langs.map((l) => {
      const lang = langMap[l.language_id] || {};
      return { language_name: lang.language_name || "" };
    });

    const name = user?.name || "";
    const family = user?.family || "";

    return {
      ...t,
      id: userId,
      user: {
        id: userId,
        name,
        family,
        branch: branchId,
        is_active: t.is_active ?? user?.is_active ?? true,
        main_img: user?.main_img || null,
      },
      language,
      Skills: t.Skills || null,
      work_experience: t.work_experience || null,
      education: t.education || null,
      more_information: t.more_information || null,
      main_video: t.main_video || null,
      main_img: user?.main_img || null,
    };
  });
}

function getCourses() {
  return ensureArray(coursesRaw).map((c) => {
    const cid = String(c.id);
    const language = langMap[c.language_id] || null;

    const relations = courseBookByCourse[cid] || [];
    const book = relations.map((rel) => {
      const bk = bookMap[rel.book_id] || {};
      return {
        id: bk.id || rel.book_id,
        book_name: bk.book_name || "",
        book_img: bk.book_img || "",
        term_number: bk.term_number || "",
        book_detail: bk.book_detail || "",
      };
    });

    return {
      ...c,
      language,
      book,
      level: c.level || [],
      students: typeof c.students === "number" ? c.students : Number(c.students) || 0,
    };
  });
}

function getPictures() {
  return ensureArray(picturesRaw)
    .filter((p) => p.is_active !== false)
    .map((p) => ({
      ...p,
      media_type_slug: mediaTypeMap[p.media_type_id]?.slug || null,
      main_img: p.main_img || null,
    }));
}

function getVideos() {
  return ensureArray(videosRaw)
    .filter((v) => v.is_active !== false)
    .map((v) => ({
      ...v,
      media_type_slug: mediaTypeMap[v.media_type_id]?.slug || null,
      main_video: v.main_video || null,
    }));
}

function filterByMediaType(arr, slug) {
  return ensureArray(arr).filter((item) => item.media_type_slug === slug);
}

export {
  getTeachers,
  getCourses,
  getBranchData,
  getPictures,
  getVideos,
  filterByMediaType,
};
