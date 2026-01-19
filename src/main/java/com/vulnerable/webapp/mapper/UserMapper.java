package com.vulnerable.webapp.mapper;

import com.vulnerable.webapp.model.User;

public interface UserMapper {
    void insertUser(User user);  // 회원가입
    User findByUsername(String username);  // 아이디로 조회 (중복 체크용)
    User login(String username, String password);  // 로그인
    User findByEmail(String email);  // 이메일로 사용자 조회
    User findByUsernameAndUsname(String username, String usname);  // 아이디와 이름으로 사용자 조회
    void updatePassword(String username, String password);  // 비밀번호 업데이트
    void updateProfileImage(String username, String profileImage);  // 프로필 이미지 업데이트
}