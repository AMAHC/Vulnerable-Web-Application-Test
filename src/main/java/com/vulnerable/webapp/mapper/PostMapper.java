package com.vulnerable.webapp.mapper;

import com.vulnerable.webapp.model.Post;
import org.apache.ibatis.annotations.Param;

import java.util.List;

public interface PostMapper {
    // 게시글 작성
    void insertPost(Post post);

    // 게시글 목록 조회 (페이징, 검색)
    List<Post> findPosts(@Param("offset") int offset,
                         @Param("size") int size,
                         @Param("search") String search);

    // 전체 게시글 수 (검색 포함)
    int countPosts(@Param("search") String search);

    // 게시글 상세 조회
    Post findById(int id);

    // 조회수 증가
    void incrementViewCount(int id);

    // 게시글 수정
    void updatePost(Post post);

    // 게시글 삭제
    void deletePost(int id);
}
