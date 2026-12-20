package com.fieldnotes.api.blog;

import com.fieldnotes.api.security.BlogPrincipal;
import jakarta.validation.Valid;
import java.net.URI;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import static com.fieldnotes.api.blog.BlogDtos.*;

@RestController
@RequestMapping("/api/blogs")
public class BlogController {
    private final BlogService blogService;

    public BlogController(BlogService blogService) {
        this.blogService = blogService;
    }

    @GetMapping
    public List<BlogResponse> published() {
        return blogService.published();
    }

    @GetMapping("/{slug}")
    public BlogResponse publishedBySlug(@PathVariable String slug) {
        return blogService.publishedBySlug(slug);
    }

    @GetMapping("/mine")
    public List<BlogResponse> mine(@AuthenticationPrincipal BlogPrincipal principal) {
        return blogService.ownerBlogs(principal);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public BlogResponse create(@Valid @RequestBody BlogRequest request,
                               @AuthenticationPrincipal BlogPrincipal principal) {
        BlogResponse created = blogService.create(request, principal);
        URI location = ServletUriComponentsBuilder.fromCurrentRequest().path("/{slug}").buildAndExpand(created.slug()).toUri();
        org.springframework.web.context.request.RequestContextHolder.currentRequestAttributes()
                .setAttribute("createdLocation", location, org.springframework.web.context.request.RequestAttributes.SCOPE_REQUEST);
        return created;
    }

    @PutMapping("/{id}")
    public BlogResponse update(@PathVariable Long id, @Valid @RequestBody BlogRequest request,
                               @AuthenticationPrincipal BlogPrincipal principal) {
        return blogService.update(id, request, principal);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id, @AuthenticationPrincipal BlogPrincipal principal) {
        blogService.delete(id, principal);
    }
}
