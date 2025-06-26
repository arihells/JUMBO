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
class SupportController extends AbstractWebsiteController
{
    /**
     * @Route(
     *      path          = "/documents",
     *      name          = "documents",
     *      methods       = {"GET"}
     * )
     */
    public function documents(Request $request)
    {
        return $this->renderJUMBO('pages/support/documents.html.twig');
    }

    /**
     * @Route(
     *      path          = "/faq",
     *      name          = "faq",
     *      methods       = {"GET"}
     * )
     */
    public function faq(Request $request)
    {
        return $this->renderJUMBO('pages/support/faq.html.twig');
    }

    /**
     * @Route(
     *      path          = "/contact",
     *      name          = "contact",
     *      methods       = {"GET"}
     * )
     */
    public function contact(Request $request)
    {
        return $this->renderJUMBO('pages/support/contact.html.twig');
    }
}
