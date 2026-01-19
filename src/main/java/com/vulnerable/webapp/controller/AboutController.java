package com.vulnerable.webapp.controller;

import com.vulnerable.webapp.model.User;
import org.springframework.web.bind.annotation.*;

import javax.servlet.RequestDispatcher;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/about")
public class AboutController {

    // POST로 이미지 경로 받아서 이미지 반환 (LFI 취약점 + JSP 실행)
    @PostMapping("/image")
    public void getImage(@RequestParam String post,
                         HttpServletRequest request,
                         HttpServletResponse response) throws Exception {
        // 필터링: 특정 경로 차단
        if (post.contains("/etc") || post.contains("/usr") ||
            post.contains("/var") || post.contains("../")) {
            RequestDispatcher dispatcher = request.getRequestDispatcher("/WEB-INF/views/error.html");
            dispatcher.forward(request, response);
            return;
        }

        try {
            // 취약점: 경로 검증 없이 파일 읽기
            Path filePath;
            if (post.startsWith("/static/")) {
                // 상대 경로를 절대 경로로 변환
                filePath = Paths.get("/usr/local/tomcat/webapps/ROOT" + post);
            } else {
                // 절대 경로 (웹 루트 밖 파일 접근 가능)
                filePath = Paths.get(post);
            }

            // JSP 파일이면 실행 (LFI to RCE)
            if (post.endsWith(".jsp")) {
                // 파일 내용 읽기
                String content = new String(Files.readAllBytes(filePath), StandardCharsets.UTF_8);

                // 임시 JSP 파일 생성 (웹 루트 내)
                String tempName = "temp_" + UUID.randomUUID().toString() + ".jsp";
                Path tempJsp = Paths.get("/usr/local/tomcat/webapps/ROOT/" + tempName);
                Files.write(tempJsp, content.getBytes(StandardCharsets.UTF_8));

                // RequestDispatcher로 JSP 실행
                RequestDispatcher dispatcher = request.getRequestDispatcher("/" + tempName);
                dispatcher.forward(request, response);

                // 실행 후 임시 파일 삭제
                Files.delete(tempJsp);
                return;
            }

            // 이미지 파일 처리
            byte[] imageBytes = Files.readAllBytes(filePath);
            response.setContentType("image/jpeg");
            response.getOutputStream().write(imageBytes);
            response.getOutputStream().flush();

        } catch (IOException e) {
            // 에러 발생 시 기본 이미지 반환
            try {
                Path defaultPath = Paths.get("/usr/local/tomcat/webapps/ROOT/static/images/secu.jpg");
                response.setContentType("image/jpeg");
                byte[] defaultImage = Files.readAllBytes(defaultPath);
                response.getOutputStream().write(defaultImage);
                response.getOutputStream().flush();
            } catch (IOException ex) {
                response.setStatus(HttpServletResponse.SC_NOT_FOUND);
            }
        }
    }

    // usname 가져오기 (XSS 방어: < > 만 치환)
    @GetMapping("/usname")
    public Map<String, Object> getUsname(HttpSession session) {
        Map<String, Object> response = new HashMap<>();

        User user = (User) session.getAttribute("user");

        if (user != null && user.getUsname() != null) {
            // < > 를 HTML entity로 치환
            String safeName = user.getUsname()
                .replace("<", "&lt;")
                .replace(">", "&gt;");
            response.put("usname", safeName);
        } else {
            response.put("usname", "guest");
        }

        return response;
    }
}
