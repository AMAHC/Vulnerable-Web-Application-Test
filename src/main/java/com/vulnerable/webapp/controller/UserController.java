package com.vulnerable.webapp.controller;

import com.vulnerable.webapp.model.User;
import com.vulnerable.webapp.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import javax.servlet.http.HttpSession;
import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/user")
public class UserController {

    @Autowired
    private UserService userService;

    // 프로필 업데이트 API
    @PostMapping("/update-profile")
    public Map<String, Object> updateProfile(
            @RequestParam(required = false) String password,
            @RequestParam(required = false) MultipartFile profileImage,
            HttpSession session) {

        Map<String, Object> response = new HashMap<>();

        try {
            User user = (User) session.getAttribute("user");
            if (user == null) {
                response.put("success", false);
                response.put("message", "로그인이 필요합니다.");
                return response;
            }

            String username = user.getUsername();

            // 비밀번호 업데이트
            if (password != null && !password.isEmpty()) {
                if (password.length() > 16) {
                    response.put("success", false);
                    response.put("message", "비밀번호는 16자 이내로 입력해주세요.");
                    return response;
                }
                userService.updatePassword(username, password);
            }

            // 프로필 이미지 업데이트
            if (profileImage != null && !profileImage.isEmpty()) {
                // Content-Type만 검증 (취약점: 파일 내용 검증 없음)
                String contentType = profileImage.getContentType();
                if (!contentType.startsWith("image/")) {
                    response.put("success", false);
                    response.put("message", "이미지 파일만 업로드 가능합니다.");
                    return response;
                }

                // 웹 루트 밖 디렉토리에 저장 (직접 접근 불가)
                String uploadDir = "/tmp/uploads/";

                // 디렉토리가 없으면 생성
                File dir = new File(uploadDir);
                if (!dir.exists()) {
                    dir.mkdirs();
                }

                // 파일명 생성: username_원본파일명 (취약점: 예측 가능)
                String originalFilename = profileImage.getOriginalFilename();
                String savedFilename = username + "_" + originalFilename;

                // 파일 저장
                Path filePath = Paths.get(uploadDir + savedFilename);
                Files.write(filePath, profileImage.getBytes());

                // DB 업데이트 (절대 경로)
                String fullPath = uploadDir + savedFilename;
                userService.updateProfileImage(username, fullPath);

                // 세션 업데이트
                user.setProfileImage(fullPath);
                session.setAttribute("user", user);
            }

            response.put("success", true);
            response.put("message", "프로필이 수정되었습니다.");

        } catch (IOException e) {
            response.put("success", false);
            response.put("message", "파일 업로드 실패: " + e.getMessage());
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", e.getMessage());
        }

        return response;
    }
}
