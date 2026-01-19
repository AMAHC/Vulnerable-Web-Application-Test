package com.vulnerable.webapp.controller;
import javax.servlet.http.HttpSession;

import com.vulnerable.webapp.model.User;
import com.vulnerable.webapp.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;


@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private UserService userService;

    @PostMapping("/register")
    public Map<String, Object> register(@RequestBody User user) {
        Map<String, Object> response = new HashMap<>();

        try {
            // username 특수문자 검증 (영문, 숫자만 허용)
            if (user.getUsername() != null) {
                if (!user.getUsername().matches("^[a-zA-Z0-9]+$")) {
                    response.put("success", false);
                    response.put("message", "아이디는 영문자와 숫자만 사용 가능합니다.");
                    return response;
                }
            }

            userService.register(user);
            response.put("success", true);
            response.put("message", "회원가입 성공");
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", e.getMessage());
        }

        return response;
    }

    @PostMapping("/login")
    public Map<String, Object> login(@RequestBody Map<String, String> credentials, HttpSession session) {
        Map<String, Object> response = new HashMap<>();

        try {
            String username = credentials.get("username");
            String password = credentials.get("password");

            User user = userService.login(username, password);

            // 세션에 사용자 정보 저장
            session.setAttribute("user", user);
            session.setAttribute("isLoggedIn", true);

            response.put("success", true);
            response.put("message", "로그인 성공");
            response.put("role", 2);
            response.put("user", user);
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", e.getMessage());
        }

        return response;
    }

    @PostMapping("/logout")
    public Map<String, Object> logout(HttpSession session) {
        session.invalidate();

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "로그아웃 되었습니다");

        return response;
    }

    @GetMapping("/check") // 세션체크 api
    public Map<String, Object> checkSession(HttpSession session) {
        Map<String, Object> response = new HashMap<>();
        User user = (User) session.getAttribute("user");

        if (user != null) {
            response.put("isLoggedIn", true);

            // 필요한 정보만 반환 (password 제외)
            Map<String, Object> userInfo = new HashMap<>();
            userInfo.put("id", user.getId());
            userInfo.put("username", user.getUsername());
            userInfo.put("usname", user.getUsname());
            userInfo.put("email", user.getEmail());
            userInfo.put("profileImage", user.getProfileImage());
            response.put("role", 2);
            response.put("user", userInfo);
        } else {
            response.put("isLoggedIn", false);
        }

        return response;
    }

    @PostMapping("/find-id")
    public Map<String, Object> findId(@RequestBody Map<String, String> request) {
        Map<String, Object> response = new HashMap<>();

        try {
            String email = request.get("email");
            User user = userService.findIdByEmail(email);

            response.put("success", true);
            response.put("username", user.getUsername());
            response.put("message", "아이디를 찾았습니다.");
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", e.getMessage());
        }

        return response;
    }

    @PostMapping("/find-password")
    public Map<String, Object> findPassword(@RequestBody Map<String, String> request) {
        Map<String, Object> response = new HashMap<>();

        try {
            String username = request.get("username");
            String usname = request.get("usname");

            User user = userService.findPasswordByUsernameAndUsname(username, usname);

            response.put("success", true);
            response.put("password", user.getPassword());
            response.put("message", "비밀번호를 찾았습니다.");
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", e.getMessage());
        }

        return response;
    }

}
