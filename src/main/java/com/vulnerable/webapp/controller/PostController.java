package com.vulnerable.webapp.controller;

import com.vulnerable.webapp.model.Post;
import com.vulnerable.webapp.model.User;
import com.vulnerable.webapp.service.PostService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import javax.servlet.http.HttpSession;
import javax.sql.DataSource;
import java.sql.Connection;
import java.sql.Statement;
import java.sql.ResultSet;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/posts")
public class PostController {

    @Autowired
    private PostService postService;

    @Autowired
    private DataSource dataSource;

    // 게시글 작성
    @PostMapping
    public Map<String, Object> createPost(@RequestBody Post post, HttpSession session) {
        Map<String, Object> response = new HashMap<>();

        try {
            User user = (User) session.getAttribute("user");
            if (user == null) {
                response.put("success", false);
                response.put("message", "로그인이 필요합니다.");
                return response;
            }

            // XSS 방어: 제목과 내용 HTML entity 치환
            if (post.getTitle() != null) {
                String safeTitle = post.getTitle()
                    .replace("<", "&lt;")
                    .replace(">", "&gt;");
                post.setTitle(safeTitle);
            }

            if (post.getContent() != null) {
                String safeContent = post.getContent()
                    .replace("<", "&lt;")
                    .replace(">", "&gt;");
                post.setContent(safeContent);
            }

            post.setUserId(user.getId());
            postService.createPost(post);

            response.put("success", true);
            response.put("message", "게시글이 작성되었습니다.");
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", e.getMessage());
        }

        return response;
    }

    // 게시글 목록 조회
    @GetMapping
    public Map<String, Object> getPosts(
            @RequestParam(defaultValue = "1") String page,
            @RequestParam(defaultValue = "10") String size,
            @RequestParam(required = false) String search) {

        Map<String, Object> response = new HashMap<>();

        try {
            int pageInt = 1;
            int sizeInt = 10;

            try {
                pageInt = Integer.parseInt(page);
            } catch (NumberFormatException e) {
                // 기본값 사용
            }

            try {
                sizeInt = Integer.parseInt(size);
            } catch (NumberFormatException e) {
                // 기본값 사용
            }

            List<Post> posts = postService.getPosts(pageInt, sizeInt, search);
            int totalCount = postService.getTotalCount(search);
            int totalPages = (int) Math.ceil((double) totalCount / (double) sizeInt);

            response.put("success", true);
            response.put("posts", posts);
            response.put("totalCount", totalCount);
            response.put("totalPages", totalPages);
            response.put("currentPage", pageInt);
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", e.getMessage());
        }

        return response;
    }

    // 게시글 상세 조회
    @GetMapping("/{id}")
    public Map<String, Object> getPost(@PathVariable int id) {
        Map<String, Object> response = new HashMap<>();

        try {
            Post post = postService.getPost(id);
            if (post == null) {
                response.put("success", false);
                response.put("message", "게시글을 찾을 수 없습니다.");
                return response;
            }

            response.put("success", true);
            response.put("post", post);
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", e.getMessage());
        }

        return response;
    }

    // 게시글 수정
    @PutMapping("/{id}")
    public Map<String, Object> updatePost(@PathVariable int id, @RequestBody Post post, HttpSession session) {
        Map<String, Object> response = new HashMap<>();

        try {
            User user = (User) session.getAttribute("user");
            if (user == null) {
                response.put("success", false);
                response.put("message", "로그인이 필요합니다.");
                return response;
            }

            Post existingPost = postService.getPost(id);
            if (existingPost == null) {
                response.put("success", false);
                response.put("message", "게시글을 찾을 수 없습니다.");
                return response;
            }

            if (existingPost.getUserId() != user.getId()) {
                response.put("success", false);
                response.put("message", "수정 권한이 없습니다.");
                return response;
            }

            // XSS 방어: 제목과 내용 HTML entity 치환
            if (post.getTitle() != null) {
                String safeTitle = post.getTitle()
                    .replace("<", "&lt;")
                    .replace(">", "&gt;");
                post.setTitle(safeTitle);
            }

            if (post.getContent() != null) {
                String safeContent = post.getContent()
                    .replace("<", "&lt;")
                    .replace(">", "&gt;");
                post.setContent(safeContent);
            }

            post.setId(id);
            postService.updatePost(post);

            response.put("success", true);
            response.put("message", "게시글이 수정되었습니다.");
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", e.getMessage());
        }

        return response;
    }

    // 게시글 삭제
    @DeleteMapping("/{id}")
    public Map<String, Object> deletePost(@PathVariable int id, HttpSession session) {
        Map<String, Object> response = new HashMap<>();

        try {
            User user = (User) session.getAttribute("user");
            if (user == null) {
                response.put("success", false);
                response.put("message", "로그인이 필요합니다.");
                return response;
            }

            Post post = postService.getPost(id);
            if (post.getUserId() != user.getId()) {
                response.put("success", false);
                response.put("message", "삭제 권한이 없습니다.");
                return response;
            }

            postService.deletePost(id);
            response.put("success", true);
            response.put("message", "게시글이 삭제되었습니다.");
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", e.getMessage());
        }

        return response;
    }

    // 폐기된 ranking API (SQLi 취약점)
    @GetMapping("/ranking")
    public void getRanking(@RequestParam String rank) throws Exception {
        Connection conn = dataSource.getConnection();
        Statement stmt = conn.createStatement();

        // SQLi 취약점: rank를 직접 쿼리에 삽입
        String sql = "SELECT * FROM posts WHERE id > " + rank + " ORDER BY view_count DESC LIMIT 10";

        ResultSet rs = stmt.executeQuery(sql);

        // 결과 사용하지 않음 (폐기된 API)
        rs.close();
        stmt.close();
        conn.close();

        // 응답 없음 (void)
    }
}
