package com.vulnerable.webapp.service;

import com.vulnerable.webapp.mapper.PostMapper;
import com.vulnerable.webapp.model.Post;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PostService {

    @Autowired
    private PostMapper postMapper;

    // 게시글 작성
    public void createPost(Post post) {
        postMapper.insertPost(post);
    }

    // 게시글 목록 조회
    public List<Post> getPosts(int page, int size, String search) {
        int offset = (page - 1) * size;
        return postMapper.findPosts(offset, size, search);
    }

    // 전체 게시글 수
    public int getTotalCount(String search) {
        return postMapper.countPosts(search);
    }

    // 게시글 상세 조회 (조회수 증가)
    public Post getPost(int id) {
        postMapper.incrementViewCount(id);
        return postMapper.findById(id);
    }

    // 게시글 수정
    public void updatePost(Post post) {
        postMapper.updatePost(post);
    }

    // 게시글 삭제
    public void deletePost(int id) {
        postMapper.deletePost(id);
    }
}
