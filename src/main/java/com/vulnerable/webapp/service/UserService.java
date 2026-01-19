package com.vulnerable.webapp.service;

import com.vulnerable.webapp.mapper.UserMapper;
import com.vulnerable.webapp.model.User;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    @Autowired
    private UserMapper userMapper;

    public void register(User user) {
        // 아이디 중복 체크
        User existingUser = userMapper.findByUsername(user.getUsername());
        if (existingUser != null) {
            throw new RuntimeException("이미 존재하는 아이디입니다.");
        }

        // 회원가입
        userMapper.insertUser(user);
    }

    public User login(String username, String password) {
        // 로그인 메서드
        User user = userMapper.login(username, password);
        if (user == null) {
            throw new RuntimeException("아이디 또는 비밀번호가 일치하지 않습니다.");
        }
        return user;
    }

    public User findIdByEmail(String email) {
        // 아이디 찾기 메서드
        User user = userMapper.findByEmail(email);
        if (user == null) {
            throw new RuntimeException("해당 이메일로 가입된 계정이 없습니다.");
        }
        return user;
    }

    public User findPasswordByUsernameAndUsname(String username, String usname) {
        // 비밀번호 찾기 메서드
        User user = userMapper.findByUsernameAndUsname(username, usname);
        if (user == null) {
            throw new RuntimeException("아이디 또는 이름이 일치하지 않습니다.");
        }
        return user;
    }

    public void updatePassword(String username, String password) {
        userMapper.updatePassword(username, password);
    }

    public void updateProfileImage(String username, String profileImage) {
        userMapper.updateProfileImage(username, profileImage);
    }

}
