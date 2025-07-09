<?php

namespace JUMBO\Controller\Website;

use Sensio\Bundle\FrameworkExtraBundle\Configuration\Cache;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;

/**
 * @Route(
 *      schemes         = {"http|https"}
 * )
 * @Cache(
 *      maxage          = "0",
 *      smaxage         = "0",
 *      expires         = "now",
 *      public          = false
 * )
 */
class ProductController extends AbstractWebsiteController
{
    /**
     * @Route(
     *      path          = "/products/{slug}",
     *      name          = "products",
     *      methods       = {"GET"}
     * )
     */
    public function products(Request $request)
    {
        return $this->renderJUMBO('pages/product/index.html.twig');
    }
}
